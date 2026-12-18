// Double-buffered synchronized multilingual HTML5 video player

class SyncLocalizationPlayer {
  constructor(mountEl, config) {
    this.mountEl = mountEl;
    this.config = config || window.LOCALIZATION_CONFIG;
    this.languages = (this.config && this.config.languages) || [];
    this.currentCode = (this.config && this.config.defaultLanguage) || (this.languages[0] && this.languages[0].code) || 'EN';
    this.switchToken = 0;
    this.activeSlotIndex = 0;
    this.lastVolume = 1;
    this.isScrubbing = false;
    this.destroyed = false;
    this.pendingCleanup = null;
    this.pendingSwitch = null;
    this.failedTargetCode = null;

    this._onFsChange = () => this._syncFullscreenIcon();
    this._onKeyDown = e => this._handleKeyDown(e);

    this.render();
    this.bindEvents();
    this.loadInitialLanguage(this.currentCode);
  }

  getLang(code) {
    return this.languages.find(l => l.code === code) || this.languages[0];
  }

  getActiveVideo() {
    return this.slots[this.activeSlotIndex];
  }

  getStandbyVideo() {
    return this.slots[this.activeSlotIndex === 0 ? 1 : 0];
  }

  formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  mapTimestamp(fromCode, toCode, timeSec) {
    const fromLang = this.getLang(fromCode);
    const toLang = this.getLang(toCode);
    if (!fromLang || !toLang) return timeSec;

    if (
      this.config.syncMode === 'scene' &&
      Array.isArray(fromLang.scenes) &&
      fromLang.scenes.length &&
      Array.isArray(toLang.scenes) &&
      toLang.scenes.length
    ) {
      const idx = fromLang.scenes.findIndex(s => timeSec >= s.start && timeSec <= s.end);
      if (idx !== -1 && toLang.scenes[idx]) {
        const srcScene = fromLang.scenes[idx];
        const dstScene = toLang.scenes[idx];
        const srcSpan = Math.max(0.001, srcScene.end - srcScene.start);
        const dstSpan = Math.max(0.001, dstScene.end - dstScene.start);
        const localOffset = (timeSec - srcScene.start) * (dstSpan / srcSpan);
        return Math.max(0, dstScene.start + localOffset);
      }
    }

    const offsetDelta = (toLang.offsetSec || 0) - (fromLang.offsetSec || 0);
    return Math.max(0, timeSec + offsetDelta);
  }

  render() {
    const activeLang = this.getLang(this.currentCode);
    this.mountEl.innerHTML = `
      <div class="sync-player" id="sync-player" tabindex="0" aria-label="Synchronized multilingual video player">
        <div class="sync-lang-bar" role="tablist" aria-label="Select audio language">
          ${this.languages.map(lang => `
            <button
              type="button"
              role="tab"
              class="sync-lang-btn ${lang.code === this.currentCode ? 'active' : ''}"
              data-lang="${lang.code}"
              data-tooltip="${lang.name}${lang.isOriginal ? ' (Original)' : ''}"
              aria-selected="${lang.code === this.currentCode ? 'true' : 'false'}"
              aria-label="Switch language to ${lang.name}${lang.isOriginal ? ' (Original)' : ''}"
              title="${lang.name}${lang.isOriginal ? ' (Original)' : ''}">
              <span class="sync-lang-code">${lang.code}</span>
            </button>
          `).join('')}
          <span class="sync-lang-active-label" id="sync-lang-label">${activeLang ? activeLang.roleLabel : ''}</span>
        </div>

        <div class="sync-viewport" id="sync-viewport">
          <div class="sync-stage-inner">
            <video class="sync-video is-active" id="sync-video-a" playsinline preload="metadata"></video>
            <video class="sync-video" id="sync-video-b" playsinline preload="none" muted></video>
          </div>

          <button type="button" class="sync-center-play" id="sync-center-play" aria-label="Play video">
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
              <polygon points="8.2,5.5 18.8,12 8.2,18.5" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
            </svg>
          </button>

          <div class="sync-loading" id="sync-loading" hidden role="status" aria-live="polite">
            <span class="sync-spinner" aria-hidden="true"></span>
            <span id="sync-loading-text">Loading ${activeLang ? activeLang.name : ''}...</span>
          </div>

          <div class="sync-error" id="sync-error" hidden role="alert">
            <p id="sync-error-text">Unable to load this video track.</p>
            <button type="button" class="sync-retry-btn" id="sync-retry-btn">Retry</button>
          </div>
        </div>

        <div class="sync-controls" id="sync-controls">
          <div class="sync-progress-wrap" id="sync-progress-wrap" role="slider" tabindex="0"
            aria-label="Seek video timeline" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <div class="sync-progress-track">
              <div class="sync-progress-buffered" id="sync-buffered"></div>
              <div class="sync-progress-played" id="sync-played"></div>
              <div class="sync-progress-thumb" id="sync-thumb"></div>
            </div>
          </div>

          <div class="sync-control-row">
            <div class="sync-controls-left">
              <button type="button" class="sync-ctrl-btn" id="sync-play-btn" aria-label="Play">
                <svg class="icon-play" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <polygon points="7,4 20,12 7,20" fill="currentColor" />
                </svg>
                <svg class="icon-pause" viewBox="0 0 24 24" width="18" height="18" hidden aria-hidden="true">
                  <rect x="6" y="4" width="4" height="16" fill="currentColor" />
                  <rect x="14" y="4" width="4" height="16" fill="currentColor" />
                </svg>
              </button>

              <span class="sync-time" id="sync-time">00:00 / 00:00</span>
            </div>

            <div class="sync-controls-right">
              <div class="sync-volume-group">
                <button type="button" class="sync-ctrl-btn" id="sync-mute-btn" aria-label="Mute">
                  <svg class="icon-vol" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                  <svg class="icon-muted" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" hidden aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                </button>
                <input type="range" class="sync-volume-slider" id="sync-volume" min="0" max="1" step="0.05" value="1"
                  aria-label="Volume" />
              </div>

              <button type="button" class="sync-speed-btn" id="sync-speed-btn" aria-label="Playback speed" title="Playback speed">1x</button>

              <button type="button" class="sync-ctrl-btn" id="sync-fs-btn" aria-label="Fullscreen" title="Fullscreen">
                <svg class="icon-fs-enter" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
                <svg class="icon-fs-exit" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" hidden aria-hidden="true">
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.root = this.mountEl.querySelector('#sync-player');
    this.slots = [
      this.mountEl.querySelector('#sync-video-a'),
      this.mountEl.querySelector('#sync-video-b')
    ];
    this.viewport = this.mountEl.querySelector('#sync-viewport');
    this.centerPlayBtn = this.mountEl.querySelector('#sync-center-play');
    this.playBtn = this.mountEl.querySelector('#sync-play-btn');
    this.muteBtn = this.mountEl.querySelector('#sync-mute-btn');
    this.volumeSlider = this.mountEl.querySelector('#sync-volume');
    this.speedBtn = this.mountEl.querySelector('#sync-speed-btn');
    this.fsBtn = this.mountEl.querySelector('#sync-fs-btn');
    this.timeEl = this.mountEl.querySelector('#sync-time');
    this.progressWrap = this.mountEl.querySelector('#sync-progress-wrap');
    this.playedBar = this.mountEl.querySelector('#sync-played');
    this.bufferedBar = this.mountEl.querySelector('#sync-buffered');
    this.thumbEl = this.mountEl.querySelector('#sync-thumb');
    this.loadingEl = this.mountEl.querySelector('#sync-loading');
    this.loadingText = this.mountEl.querySelector('#sync-loading-text');
    this.errorEl = this.mountEl.querySelector('#sync-error');
    this.errorText = this.mountEl.querySelector('#sync-error-text');
    this.retryBtn = this.mountEl.querySelector('#sync-retry-btn');
    this.activeLabelEl = this.mountEl.querySelector('#sync-lang-label');
    this.langButtons = Array.from(this.mountEl.querySelectorAll('.sync-lang-btn'));
  }

  bindEvents() {
    this.slots.forEach((video, idx) => {
      video.addEventListener('timeupdate', () => {
        if (idx === this.activeSlotIndex) {
          if (!this.pendingSwitch && this.loadingEl && !this.loadingEl.hidden && !video.paused && video.readyState >= 3) {
            this._setLoading(false);
          }
          if (!this.isScrubbing) this._updateProgressUI();
        }
      });
      video.addEventListener('progress', () => {
        if (idx === this.activeSlotIndex) this._updateBufferedUI();
      });
      video.addEventListener('loadedmetadata', () => {
        if (idx === this.activeSlotIndex) this._updateProgressUI();
      });
      video.addEventListener('play', () => {
        if (idx === this.activeSlotIndex) this._syncPlayIcons();
      });
      video.addEventListener('pause', () => {
        if (idx === this.activeSlotIndex) this._syncPlayIcons();
      });
      video.addEventListener('ended', () => {
        if (idx === this.activeSlotIndex) this._syncPlayIcons();
      });
      video.addEventListener('waiting', () => {
        if (idx === this.activeSlotIndex) this._setLoading(true, `Buffering ${this.getLang(this.currentCode).name}...`);
      });
      video.addEventListener('canplay', () => {
        if (idx === this.activeSlotIndex) this._setLoading(false);
      });
      video.addEventListener('playing', () => {
        if (idx === this.activeSlotIndex) this._setLoading(false);
      });
      video.addEventListener('error', () => {
        if (idx === this.activeSlotIndex) {
          this._setLoading(false);
          this._showError(`Unable to load ${this.getLang(this.currentCode).name} video track.`);
        }
      });
      video.addEventListener('click', () => this.togglePlay());
    });

    this.centerPlayBtn.addEventListener('click', () => this.togglePlay());
    this.playBtn.addEventListener('click', () => this.togglePlay());

    this.muteBtn.addEventListener('click', () => this.toggleMute());
    this.volumeSlider.addEventListener('input', () => {
      const val = parseFloat(this.volumeSlider.value);
      const video = this.getActiveVideo();
      video.volume = val;
      video.muted = val === 0;
      if (val > 0) this.lastVolume = val;
      this._syncVolumeUI();
    });

    const speeds = [1, 1.25, 1.5, 0.75];
    this.speedBtn.addEventListener('click', () => {
      const video = this.getActiveVideo();
      const currIdx = speeds.indexOf(video.playbackRate);
      const nextRate = speeds[(currIdx + 1) % speeds.length];
      video.playbackRate = nextRate;
      this.speedBtn.textContent = `${nextRate}x`;
    });

    this.fsBtn.addEventListener('click', () => this.toggleFullscreen());

    // Progress scrub (mouse + touch)
    const scrubFromClientX = clientX => {
      const video = this.getActiveVideo();
      const rect = this.progressWrap.getBoundingClientRect();
      if (!rect.width || !video.duration) return;
      const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      video.currentTime = pct * video.duration;
      this._updateProgressUI();
    };

    this.progressWrap.addEventListener('pointerdown', e => {
      this.isScrubbing = true;
      this.progressWrap.setPointerCapture(e.pointerId);
      scrubFromClientX(e.clientX);
    });
    this.progressWrap.addEventListener('pointermove', e => {
      if (this.isScrubbing) scrubFromClientX(e.clientX);
    });
    this.progressWrap.addEventListener('pointerup', e => {
      if (this.isScrubbing) {
        this.isScrubbing = false;
        scrubFromClientX(e.clientX);
      }
    });
    this.progressWrap.addEventListener('keydown', e => {
      const video = this.getActiveVideo();
      if (!video.duration) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        video.currentTime = Math.min(video.duration, video.currentTime + 5);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        video.currentTime = Math.max(0, video.currentTime - 5);
      }
    });

    this.langButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetCode = btn.dataset.lang;
        if (targetCode) this.switchLanguage(targetCode);
      });
    });

    this.retryBtn.addEventListener('click', () => {
      this._hideError();
      if (this.failedTargetCode && this.failedTargetCode !== this.currentCode) {
        const retryCode = this.failedTargetCode;
        this.failedTargetCode = null;
        this.switchLanguage(retryCode);
      } else {
        this.loadInitialLanguage(this.currentCode);
      }
    });

    this.root.addEventListener('keydown', this._onKeyDown);
    document.addEventListener('fullscreenchange', this._onFsChange);
    document.addEventListener('webkitfullscreenchange', this._onFsChange);
  }

  _handleKeyDown(e) {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === ' ' || e.key.toLowerCase() === 'k') {
      if (e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        this.togglePlay();
      }
    } else if (e.key.toLowerCase() === 'm') {
      this.toggleMute();
    } else if (e.key.toLowerCase() === 'f') {
      this.toggleFullscreen();
    }
  }

  loadInitialLanguage(code) {
    const lang = this.getLang(code);
    const video = this.getActiveVideo();
    this._hideError();
    this._setLoading(true, `Loading ${lang.name}...`);
    video.src = lang.src;
    video.preload = 'metadata';
    video.load();
    this._updateActiveLanguageUI(code);
  }

  switchLanguage(targetCode) {
    if (this.destroyed) return;
    if (targetCode === this.currentCode && !this.pendingSwitch) return;
    const targetLang = this.getLang(targetCode);
    if (!targetLang) return;

    // Preserve intended playback state across rapid consecutive switches
    const interrupted = this.pendingSwitch;
    if (this.pendingCleanup) {
      this.pendingCleanup();
      this.pendingCleanup = null;
    }

    const token = ++this.switchToken;
    const prevVideo = this.getActiveVideo();
    const nextVideo = this.getStandbyVideo();
    const fromCode = interrupted ? interrupted.sourceCode : this.currentCode;

    // 1–3. Capture exact playback timestamp, play/pause state, and audio/speed settings
    const rawTime = interrupted
      ? interrupted.rawTime
      : (Number.isFinite(prevVideo.currentTime) ? prevVideo.currentTime : 0);
    const wasPlaying = interrupted
      ? interrupted.wasPlaying
      : (!prevVideo.paused && !prevVideo.ended);
    const savedVolume = interrupted ? interrupted.savedVolume : prevVideo.volume;
    const savedMuted = interrupted ? interrupted.savedMuted : prevVideo.muted;
    const savedRate = interrupted ? interrupted.savedRate : (prevVideo.playbackRate || 1);
    const targetTime = this.mapTimestamp(fromCode, targetCode, rawTime);

    this.failedTargetCode = null;
    this.pendingSwitch = { sourceCode: fromCode, targetCode, rawTime, wasPlaying, savedVolume, savedMuted, savedRate };

    // Handle clicking back to current active track while another switch was in progress
    if (targetCode === this.currentCode) {
      this.pendingSwitch = null;
      this._hideError();
      this._setLoading(false);
      this._updateActiveLanguageUI(this.currentCode);
      if (wasPlaying) prevVideo.play().catch(() => {});
      return;
    }

    // Pause active stream immediately to preserve exact frame & prevent audio drift/overlap,
    // while keeping its last frame visible above the standby buffer (zero black screen flash)
    if (!prevVideo.paused) prevVideo.pause();

    this._hideError();
    this._setLoading(true, `Switching to ${targetLang.name}...`);
    this._updateActiveLanguageUI(targetCode);

    // 4. Load selected language video into muted standby buffer
    nextVideo.muted = true;
    nextVideo.preload = 'auto';
    nextVideo.src = targetLang.src;

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      nextVideo.removeEventListener('loadedmetadata', onMeta);
      nextVideo.removeEventListener('loadeddata', onFrameReady);
      nextVideo.removeEventListener('seeked', onSeeked);
      nextVideo.removeEventListener('canplay', onFrameReady);
      nextVideo.removeEventListener('error', onError);
    };

    this.pendingCleanup = () => {
      cleanup();
      nextVideo.pause();
      nextVideo.removeAttribute('src');
      nextVideo.load();
    };

    let seekCompleted = false;
    let frameReady = false;

    const finalizeSwap = () => {
      if (this.destroyed || token !== this.switchToken || !seekCompleted || !frameReady) return;
      cleanup();
      this.pendingCleanup = null;
      this.pendingSwitch = null;

      // 8. Restore previous playback settings
      nextVideo.volume = savedVolume;
      nextVideo.muted = savedMuted;
      nextVideo.playbackRate = savedRate;

      // Swap active visibility cleanly with zero blank flash
      nextVideo.classList.add('is-active');
      prevVideo.classList.remove('is-active');
      this.activeSlotIndex = this.activeSlotIndex === 0 ? 1 : 0;
      this.currentCode = targetCode;

      // Release previous buffer cleanly so only 1 stream remains active
      prevVideo.pause();
      prevVideo.muted = true;
      prevVideo.removeAttribute('src');
      prevVideo.load();

      this._setLoading(false);
      this._updateProgressUI();
      this._syncVolumeUI();
      this.speedBtn.textContent = `${savedRate}x`;

      // 9. Resume playback ONLY if previous video was playing
      if (wasPlaying) {
        nextVideo.play().catch(() => {
          this._syncPlayIcons();
        });
      } else {
        this._syncPlayIcons();
      }
    };

    const onMeta = () => {
      if (this.destroyed || token !== this.switchToken) return;
      // 6. Seek to mapped playback timestamp once metadata is available
      const clamped = Number.isFinite(nextVideo.duration)
        ? Math.min(Math.max(0, targetTime), Math.max(0, nextVideo.duration - 0.05))
        : Math.max(0, targetTime);

      if (Math.abs(nextVideo.currentTime - clamped) < 0.02) {
        seekCompleted = true;
        if (nextVideo.readyState >= 3) {
          frameReady = true;
          finalizeSwap();
        }
      } else {
        nextVideo.currentTime = clamped;
      }
    };

    const onSeeked = () => {
      if (this.destroyed || token !== this.switchToken) return;
      seekCompleted = true;
      if (nextVideo.readyState >= 2) {
        frameReady = true;
        finalizeSwap();
      }
    };

    const onFrameReady = () => {
      if (this.destroyed || token !== this.switchToken) return;
      if (nextVideo.readyState >= 2) {
        frameReady = true;
        if (seekCompleted) finalizeSwap();
      }
    };

    const onError = () => {
      if (this.destroyed || token !== this.switchToken) return;
      cleanup();
      this.pendingCleanup = null;
      this.pendingSwitch = null;
      this.failedTargetCode = targetCode;
      this._setLoading(false);
      // Restore active button back to still-visible working video
      this._updateActiveLanguageUI(this.currentCode);
      this._showError(`Could not load ${targetLang.name} video stream.`);
    };

    nextVideo.addEventListener('loadedmetadata', onMeta);
    nextVideo.addEventListener('loadeddata', onFrameReady);
    nextVideo.addEventListener('seeked', onSeeked);
    nextVideo.addEventListener('canplay', onFrameReady);
    nextVideo.addEventListener('error', onError);
    nextVideo.load();
  }

  togglePlay() {
    const video = this.getActiveVideo();
    if (!video) return;
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  toggleMute() {
    const video = this.getActiveVideo();
    if (!video) return;
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = this.lastVolume || 1;
    } else {
      if (video.volume > 0) this.lastVolume = video.volume;
      video.muted = true;
    }
    this._syncVolumeUI();
  }

  toggleFullscreen() {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (this.root.requestFullscreen) this.root.requestFullscreen();
      else if (this.root.webkitRequestFullscreen) this.root.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  }

  _updateActiveLanguageUI(code) {
    const lang = this.getLang(code);
    this.langButtons.forEach(btn => {
      const isMatch = btn.dataset.lang === code;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
    if (this.activeLabelEl && lang) {
      this.activeLabelEl.textContent = lang.roleLabel;
    }
  }

  _updateProgressUI() {
    const video = this.getActiveVideo();
    const cur = video.currentTime || 0;
    const dur = Number.isFinite(video.duration) ? video.duration : (this.config.durationSec || 0);
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;

    this.playedBar.style.width = `${pct}%`;
    this.thumbEl.style.left = `${pct}%`;
    this.timeEl.textContent = `${this.formatTime(cur)} / ${this.formatTime(dur)}`;
    this.progressWrap.setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  _updateBufferedUI() {
    const video = this.getActiveVideo();
    const dur = Number.isFinite(video.duration) ? video.duration : 0;
    if (!dur || !video.buffered.length) {
      this.bufferedBar.style.width = '0%';
      return;
    }
    const end = video.buffered.end(video.buffered.length - 1);
    this.bufferedBar.style.width = `${Math.min(100, (end / dur) * 100)}%`;
  }

  _syncPlayIcons() {
    const video = this.getActiveVideo();
    const playing = !video.paused && !video.ended;
    this.playBtn.querySelector('.icon-play').hidden = playing;
    this.playBtn.querySelector('.icon-pause').hidden = !playing;
    this.playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    this.centerPlayBtn.hidden = playing;
  }

  _syncVolumeUI() {
    const video = this.getActiveVideo();
    const muted = video.muted || video.volume === 0;
    this.muteBtn.querySelector('.icon-vol').hidden = muted;
    this.muteBtn.querySelector('.icon-muted').hidden = !muted;
    this.muteBtn.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
    this.volumeSlider.value = muted ? '0' : String(video.volume);
  }

  _syncFullscreenIcon() {
    const isFs = Boolean(document.fullscreenElement === this.root || document.webkitFullscreenElement === this.root);
    this.fsBtn.querySelector('.icon-fs-enter').hidden = isFs;
    this.fsBtn.querySelector('.icon-fs-exit').hidden = !isFs;
    this.fsBtn.setAttribute('aria-label', isFs ? 'Exit fullscreen' : 'Fullscreen');
  }

  _setLoading(show, text) {
    if (text && this.loadingText) this.loadingText.textContent = text;
    if (this.loadingEl) this.loadingEl.hidden = !show;
  }

  _showError(msg) {
    if (this.errorText) this.errorText.textContent = msg;
    if (this.errorEl) this.errorEl.hidden = false;
  }

  _hideError() {
    if (this.errorEl) this.errorEl.hidden = true;
  }

  destroy() {
    this.destroyed = true;
    this.switchToken++;
    this.pendingSwitch = null;
    if (this.pendingCleanup) {
      this.pendingCleanup();
      this.pendingCleanup = null;
    }
    this.slots.forEach(v => {
      v.pause();
      v.removeAttribute('src');
      v.load();
    });
    document.removeEventListener('fullscreenchange', this._onFsChange);
    document.removeEventListener('webkitfullscreenchange', this._onFsChange);
    if (this.root) this.root.removeEventListener('keydown', this._onKeyDown);
  }
}

window.SyncLocalizationPlayer = SyncLocalizationPlayer;
