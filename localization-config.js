// Centralized configuration for the synchronized multilingual video player.
// Replace `src` values with CDN / HTTP-range-capable MP4 URLs when deploying externally.
// Verified source inspection across all 6 MP4s:
// - Resolution: 1080x1920 (9:16 portrait), 60 fps, H.264 (avc1) + AAC 48kHz (mp4a)
// - Duration: 139.20s video / 139.22s audio, faststart (moov before mdat) enabled
// - Original master (`Amaresh frndly Spider-Man.mp4`) verified Hindi (`hin` track language)

window.LOCALIZATION_CONFIG = {
  projectId: 'multilingual-ai-video',
  title: 'Multilingual AI Video',
  defaultLanguage: 'EN',
  syncMode: 'exact', // 'exact' (verified identical 8352-frame timeline) or 'scene'
  aspectRatio: '9:16',
  resolution: '1080x1920',
  fps: 60,
  durationSec: 139.2,
  poster: 'images/projects/ai-localization.svg',
  languages: [
    {
      code: 'EN',
      name: 'English',
      roleLabel: 'English (Localized Dub)',
      src: 'Videos/localized/en.mp4',
      driveSourceId: '1er4aY8toI70Pt1A_XYjfy0IPSiyLG4WW',
      offsetSec: 0,
      scenes: []
    },
    {
      code: 'HI',
      name: 'Hindi',
      isOriginal: true,
      roleLabel: 'Hindi (Original Master)',
      src: 'Videos/localized/hi.mp4',
      driveSourceId: '1Stct5Sd1JrrYilOTULmzVuoQrRz4e0AA',
      offsetSec: 0,
      scenes: []
    },
    {
      code: 'TA',
      name: 'Tamil',
      roleLabel: 'Tamil (Localized Dub)',
      src: 'Videos/localized/ta.mp4',
      driveSourceId: '1xP9HH0zUe_0Saixz9RZLbUVEs179kc9y',
      offsetSec: 0,
      scenes: []
    },
    {
      code: 'TE',
      name: 'Telugu',
      roleLabel: 'Telugu (Localized Dub)',
      src: 'Videos/localized/te.mp4',
      driveSourceId: '1F6L7N4x70br8VgOBoA31KdslJtbzsz_4',
      offsetSec: 0,
      scenes: []
    },
    {
      code: 'KN',
      name: 'Kannada',
      roleLabel: 'Kannada (Localized Dub)',
      src: 'Videos/localized/kn.mp4',
      driveSourceId: '1orZX_7sB9Z1JbjhTaBkd2VXjPmjixPYs',
      offsetSec: 0,
      scenes: []
    },
    {
      code: 'ML',
      name: 'Malayalam',
      roleLabel: 'Malayalam (Localized Dub)',
      src: 'Videos/localized/ml.mp4',
      driveSourceId: '1z0uUd0O_ueZsM_j0BerVER8H03wqnyeY',
      offsetSec: 0,
      scenes: []
    }
  ]
};
