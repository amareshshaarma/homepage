// -- WORK PAGE EDITORIAL PORTFOLIO DATA & LOGIC --

const CATEGORY_LABELS = {
  'ai-filmmaking': 'AI Filmmaking',
  corporate: 'Corporate Films',
  'motion-design': 'Motion Design',
  advertisements: 'Advertisements',
  'social-content': 'Social Content',
  'graphic-design': 'Graphic Design',
  'ai-localization': 'AI Localization',
  'ai-workflows': 'AI Workflows'
};

const PROJECTS_DATA = [
  // -- 16:9 LANDSCAPE PROJECTS --
  {
    id: 'corporate-brand-film',
    featuredSlot: 'lead',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Corporate Brand Film',
    primaryCategory: 'Corporate Films',
    categories: ['corporate'],
    productionMethod: 'Hybrid Production',
    projectType: 'Professional Work',
    year: '2025',
    role: 'Creative Producer & Lead Editor',
    thumbnail: 'images/projects/corporate-film.svg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1NtwN1hWp0Od_P8IbBXbVs0qtuuvrE2Cl/preview',
    overview: 'A narrative-driven corporate brand and culture film structured to communicate organizational vision, team identity, and stakeholder trust.',
    objective: 'Deliver a clear, emotionally grounded brand film suitable for employer branding, onboarding, and executive communication.',
    contribution: 'Handled narrative structuring, pacing, B-roll assembly, color grading, sound mixing, and finishing.',
    approach: 'Balanced authentic documentary-style moments with clean title cards, rhythmic music cues, and calibrated color tone.',
    breakdown: {
      manual: 'Multi-track timeline editing, interview pacing, sound design, music mastering, and color grading in DaVinci Resolve & Premiere Pro.',
      ai: 'AI-assisted script structuring and dialogue noise cleanup.'
    },
    tools: ['Adobe Premiere Pro', 'DaVinci Resolve', 'Adobe Audition', 'Frame.io'],
    deliverables: [
      'Master 16:9 corporate brand film',
      'Subtitled presentation version',
      'Platform-ready digital exports'
    ]
  },
  {
    id: 'tech-review-edit',
    featuredSlot: 'side-1',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Motion & Tech Breakdown',
    primaryCategory: 'Motion Design',
    categories: ['motion-design', 'social-content'],
    productionMethod: 'Manual Production',
    projectType: 'Client Work',
    year: '2025',
    role: 'Lead Video Editor & Motion Designer',
    thumbnail: 'images/projects/motion-explainer.svg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1IQuMDhsI2YdkvLrpyWg4IkO5_hyNBbQh/preview',
    overview: 'A structured long-form edit balancing informative narrative pacing, animated spec callouts, and clean product B-roll.',
    objective: 'Sustain high viewer retention across a technical breakdown with crisp visual cues and balanced audio clarity.',
    contribution: 'A-roll tightening, B-roll pacing, animated callout graphics, sound effects, and color correction.',
    approach: 'Anchored technical explanations with subtle kinetic motion callouts and measured pacing shifts.',
    breakdown: {
      manual: 'Long-form storytelling edit, animated UI/spec callouts, and audio sweetening.'
    },
    tools: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    deliverables: [
      '16:9 YouTube master video',
      'Custom animated callout pack'
    ]
  },
  {
    id: 'multilingual-ai-video',
    featuredSlot: 'side-2',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Multilingual AI Video',
    primaryCategory: 'AI Localization',
    categories: ['ai-localization', 'ai-filmmaking'],
    productionMethod: 'Hybrid Production',
    projectType: 'Experimental Project',
    year: '2026',
    role: 'AI Localization & Audio-Visual Producer',
    thumbnail: 'images/projects/ai-localization.svg',
    mediaType: 'localization',
    languages: [
      {
        code: 'EN',
        name: 'English (Original)',
        notes: 'Source narrative timing, speaker cadence reference, and clean dialogue stem.',
        embedType: 'image',
        src: 'images/projects/ai-localization.svg'
      },
      {
        code: 'HI',
        name: 'Hindi (AI Dub)',
        notes: 'Script-adapted Hindi translation preserving natural pacing and vocal tone.',
        embedType: 'image',
        src: 'images/projects/ai-localization.svg'
      },
      {
        code: 'ES',
        name: 'Spanish (Prototype)',
        notes: 'Timing-aligned multilingual voice synthesis workflow with subtitle sync.',
        embedType: 'image',
        src: 'images/projects/ai-localization.svg'
      }
    ],
    overview: 'An experimental localization workflow exploring how a master film can adapt cleanly across languages while preserving vocal character and timing.',
    objective: 'Prototype scalable multilingual adaptation using AI voice generation, translation pacing, and lip-sync tooling.',
    contribution: 'Dialogue segmentation, voice synthesis testing, audio stem cleanup, and multilingual mix verification.',
    approach: 'Separated music and SFX stems cleanly from dialogue before adapting pacing per target language.',
    breakdown: {
      manual: 'Stem separation, mix balancing, and subtitle timing alignment.',
      ai: 'AI voice synthesis, multilingual dubbing alignment, and lip-sync testing.'
    },
    tools: ['ElevenLabs', 'HeyGen', 'Descript', 'Adobe Audition', 'Adobe Premiere Pro'],
    deliverables: [
      'Clean M&E stems',
      'Multilingual localization prototypes'
    ]
  },
  {
    id: 'travel-vlog-cinematic',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Travel & Lifestyle Cinematic Film',
    primaryCategory: 'Social Content',
    categories: ['social-content', 'corporate'],
    productionMethod: 'Manual Production',
    projectType: 'Client Work',
    year: '2025',
    role: 'Editor & Colorist',
    thumbnail: 'images/projects/corporate-film.svg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1JsnZTONkJmi4RIGXKJuheStyE02neARx/preview',
    overview: 'An atmospheric travel and lifestyle story driven by ambient sound design, natural rhythm, and warm cinematic grading.',
    objective: 'Capture sense of place and mood through cohesive pacing and seamless audio transitions.',
    contribution: 'Story assembly, ambient soundscaping, speed-ramping, and film-inspired color grading.',
    approach: 'Built smooth scene bridges using foley risers and matched movement cuts.',
    breakdown: {
      manual: 'Narrative editing, ambient sound design, and color grading.'
    },
    tools: ['DaVinci Resolve', 'Adobe Premiere Pro', 'Adobe Audition'],
    deliverables: ['16:9 atmospheric travel film']
  },
  {
    id: 'motivational-montage',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'High-Impact Story Montage',
    primaryCategory: 'Advertisements',
    categories: ['advertisements', 'social-content'],
    productionMethod: 'Manual Production',
    projectType: 'Client Work',
    year: '2025',
    role: 'Video Editor & Sound Designer',
    thumbnail: 'images/projects/corporate-film.svg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1gx25MkEQBSAN6IsVEDlKXGbiAdWEG-Xu/preview',
    overview: 'A dynamic storytelling montage built around crescendo music phrasing, punchy sound risers, and visual momentum.',
    objective: 'Build emotional energy and sustain viewer attention from opening hook to closing frame.',
    contribution: 'Pacing architecture, beat-synced cutting, voice-music ducking, and finishing.',
    approach: 'Cut visually on percussive hits and vocal cadence to maximize rhythmic impact.',
    breakdown: {
      manual: 'Beat-synced montage editing, SFX layering, and audio mixing.'
    },
    tools: ['Adobe Premiere Pro', 'After Effects', 'Adobe Audition'],
    deliverables: ['16:9 montage master']
  },
  {
    id: 'podcast-full-episode',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Long-Form Podcast Production',
    primaryCategory: 'Social Content',
    categories: ['social-content', 'corporate'],
    productionMethod: 'Manual Production',
    projectType: 'Client Work',
    year: '2025',
    role: 'Podcast Editor',
    thumbnail: 'images/projects/corporate-film.svg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1MesLxCWcbiDvdhsTUIxrO47akzvmCDyX/preview',
    overview: 'Multi-camera long-form podcast episode editing with conversational pacing, lower-thirds, and broadcast dialogue clarity.',
    objective: 'Create a polished long-form viewing experience with balanced vocal loudness and crisp camera switching.',
    contribution: 'Multi-cam switching, pacing cleanup, dialogue EQ/compression, and intro/outro integration.',
    approach: 'Preserved natural conversation rhythm while tightening pauses and framing key reactions.',
    breakdown: {
      manual: 'Multi-cam sync, editorial cutdowns, and dialogue mastering.'
    },
    tools: ['Adobe Premiere Pro', 'Adobe Audition', 'Descript'],
    deliverables: ['Full 16:9 podcast episode']
  },
  {
    id: 'agentic-creative-pipeline',
    group: 'landscape',
    format: '16:9',
    isVideo: false,
    title: 'Agentic AI Production Pipeline',
    primaryCategory: 'AI Workflows',
    categories: ['ai-workflows'],
    productionMethod: 'Hybrid Production',
    projectType: 'Experimental Project',
    year: '2026',
    role: 'Creative Technologist',
    thumbnail: 'images/projects/creative-automation.svg',
    mediaType: 'gallery',
    gallery: [
      {
        src: 'images/projects/creative-automation.svg',
        caption: 'Brief / API -> Agent + MCP -> Render Pipe -> Delivery'
      }
    ],
    overview: 'An experimental creative automation workflow connecting scripting agents, MCP tools, asset generation APIs, and programmatic video assembly.',
    objective: 'Streamline repetitive production stages between ideation, asset variants, and delivery while keeping human creative judgment central.',
    contribution: 'System architecture mapping, tool integration testing, and prototype pipeline validation.',
    approach: 'Mapped manual editorial checkpoints to modular automated steps.',
    breakdown: {
      manual: 'Workflow architecture design and editorial quality gates.',
      ai: 'Agentic prompt chaining, MCP tool calls, and API asset prototypes.'
    },
    tools: ['Claude', 'OpenAI Codex', 'Google Antigravity', 'MCP', 'Remotion'],
    deliverables: ['Experimental creative automation architecture']
  },

  // -- 9:16 PORTRAIT PROJECTS --
  {
    id: 'ai-cinematic-film',
    group: 'portrait',
    format: '9:16',
    isVideo: true,
    title: 'AI Cinematic Film',
    primaryCategory: 'AI Filmmaking',
    categories: ['ai-filmmaking', 'social-content'],
    productionMethod: 'AI Generated',
    projectType: 'Concept Project',
    year: '2026',
    role: 'AI Director & Post-Production Lead',
    thumbnail: 'images/projects/portrait-ai.svg',
    mediaType: 'iframe',
    embedUrl: 'https://www.instagram.com/reel/DRl4vOuCCdW/embed',
    overview: 'A short-form generative film focused on cinematic camera grammar, visual continuity, and atmospheric vertical storytelling.',
    objective: 'Test cohesive mood, lighting continuity, and dramatic pacing in generative vertical cinema.',
    contribution: 'Prompt direction, keyframe curation, image-to-video motion synthesis, editing, and sound design.',
    approach: 'Planned intentional shot lists before generating motion clips and refining in post.',
    breakdown: {
      manual: 'Montage pacing, sound layering, and color polish.',
      ai: 'Prompt engineering, keyframe styling, and generative video passes.'
    },
    tools: ['Midjourney', 'Runway', 'Google Veo', 'Adobe Premiere Pro', 'After Effects'],
    deliverables: ['9:16 vertical cinematic film']
  },
  {
    id: 'motion-graphics-explainer',
    group: 'portrait',
    format: '9:16',
    isVideo: true,
    title: 'Motion Graphics Explainer',
    primaryCategory: 'Motion Design',
    categories: ['motion-design', 'social-content'],
    productionMethod: 'Manual Production',
    projectType: 'Client Work',
    year: '2025',
    role: 'Motion Designer & Editor',
    thumbnail: 'images/projects/portrait-motion.svg',
    mediaType: 'iframe',
    embedUrl: 'https://www.instagram.com/reel/DRhMB5_D5q7/embed',
    overview: 'A fast-paced motion graphics and kinetic typography explainer crafted for mobile-first attention and clarity.',
    objective: 'Distill complex ideas into crisp, dynamic visual beats with tight audio sync.',
    contribution: 'Storyboarding, typography layouts, bezier motion animation, and SFX timing.',
    approach: 'Used custom speed graphs and strong typographic contrast to guide viewer focus.',
    breakdown: {
      manual: 'Keyframe curve sculpting, kinetic typography rigging, and sound timing in After Effects.'
    },
    tools: ['Adobe After Effects', 'Illustrator', 'Adobe Premiere Pro', 'Figma'],
    deliverables: ['9:16 animated explainer']
  },
  {
    id: 'brand-advertisement',
    group: 'portrait',
    format: '9:16',
    isVideo: true,
    title: 'Brand Advertisement',
    primaryCategory: 'Advertisements',
    categories: ['advertisements', 'ai-filmmaking'],
    productionMethod: 'Hybrid Production',
    projectType: 'Concept Project',
    year: '2026',
    role: 'Creative Director & Editor',
    thumbnail: 'images/projects/portrait-social.svg',
    mediaType: 'iframe',
    embedUrl: 'https://www.instagram.com/reel/DMIEj52vPYh/embed',
    overview: 'A commercial product visualization showcase combining generative staging with sharp commercial editing.',
    objective: 'Demonstrate high-impact vertical commercial storytelling for digital campaigns.',
    contribution: 'Directed product framing, generative environment exploration, commercial pacing, and finishing.',
    approach: 'Emphasized tactile lighting contrast and hook-first visual framing.',
    breakdown: {
      manual: 'Commercial edit pacing, titles, and sound polish.',
      ai: 'Generative environment staging and product visualization passes.'
    },
    tools: ['Runway', 'Adobe Firefly', 'After Effects', 'Adobe Premiere Pro'],
    deliverables: ['9:16 commercial promo reel']
  },
  {
    id: 'ai-brand-concept-reel',
    group: 'portrait',
    format: '9:16',
    isVideo: true,
    title: 'AI Brand Concept Reel',
    primaryCategory: 'AI Filmmaking',
    categories: ['ai-filmmaking', 'advertisements'],
    productionMethod: 'AI Generated',
    projectType: 'Concept Project',
    year: '2026',
    role: 'AI Visual Director',
    thumbnail: 'images/projects/portrait-ai.svg',
    mediaType: 'iframe',
    embedUrl: 'https://www.instagram.com/reel/DPiYTl8iB8T/embed',
    overview: 'Generative brand concept exploration uniting smooth visual transitions with modern advertising pacing.',
    objective: 'Prototype rapid visual brand storytelling through generative video tools.',
    contribution: 'Concept direction, prompt iteration, sequence assembly, and sound design.',
    approach: 'Combined crisp imagery with beat-driven short cuts.',
    breakdown: {
      manual: 'Rhythmic sequence editing and audio sync.',
      ai: 'Generative shot synthesis and visual style exploration.'
    },
    tools: ['Runway', 'Midjourney', 'Adobe Premiere Pro'],
    deliverables: ['9:16 AI concept reel']
  },
  {
    id: 'ai-event-teaser',
    group: 'portrait',
    format: '9:16',
    isVideo: true,
    title: 'Event Highlight Teaser',
    primaryCategory: 'Social Content',
    categories: ['social-content', 'corporate'],
    productionMethod: 'Hybrid Production',
    projectType: 'Client Work',
    year: '2025',
    role: 'Video Editor & Motion Artist',
    thumbnail: 'images/projects/portrait-social.svg',
    mediaType: 'iframe',
    embedUrl: 'https://www.instagram.com/reel/DLUeA9Hvam-/embed',
    overview: 'Vertical event teaser cut capturing live energy, crowd highlights, and fast-paced editorial rhythm.',
    objective: 'Deliver a share-ready social recap for vertical feeds.',
    contribution: 'Highlight selection, rhythmic editing, kinetic overlays, and audio sync.',
    approach: 'Matched rapid visual bursts to soundtrack tempo.',
    breakdown: {
      manual: 'Fast-cut highlight editing and title overlays.',
      ai: 'AI-assisted visual enhancement.'
    },
    tools: ['Adobe Premiere Pro', 'After Effects'],
    deliverables: ['9:16 Instagram Reel']
  },
  {
    id: 'ai-vfx-breakdown',
    group: 'portrait',
    format: '9:16',
    isVideo: true,
    title: 'VFX & Compositing Breakdown',
    primaryCategory: 'Motion Design',
    categories: ['motion-design', 'ai-filmmaking'],
    productionMethod: 'Hybrid Production',
    projectType: 'Personal Project',
    year: '2026',
    role: 'VFX Compositor & Motion Artist',
    thumbnail: 'images/projects/portrait-motion.svg',
    mediaType: 'iframe',
    embedUrl: 'https://www.instagram.com/reel/DNNpe03Proo/embed',
    overview: 'Visual effects compositing, motion tracking, and generative layer integration presented in a concise vertical showcase.',
    objective: 'Demonstrate clean compositing integration paired with modern generative assets.',
    contribution: 'Motion tracking, keying/roto compositing, lighting match, and final color grade.',
    approach: 'Focused on edge blending, perspective lock, and film grain consistency.',
    breakdown: {
      manual: 'Tracking, roto, and compositing layers in After Effects.',
      ai: 'Generative visual element exploration.'
    },
    tools: ['After Effects', 'DaVinci Resolve', 'Runway'],
    deliverables: ['9:16 VFX breakdown reel']
  },
  {
    id: 'vertical-retention-reel',
    group: 'portrait',
    format: '9:16',
    isVideo: true,
    title: 'Vertical Retention Edit',
    primaryCategory: 'Social Content',
    categories: ['social-content', 'motion-design'],
    productionMethod: 'Manual Production',
    projectType: 'Client Work',
    year: '2025',
    role: 'Short-Form Video Editor',
    thumbnail: 'images/projects/portrait-social.svg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/18bSgqkmZ3l6eqXTrH47I4e4-aTDeCWX5/preview',
    overview: 'Short-form retention edit crafted with strong opening framing, crisp captions, and purposeful pacing.',
    objective: 'Hold viewer attention across mobile vertical feeds.',
    contribution: 'Hook structuring, caption styling, B-roll layering, and SFX pacing.',
    approach: 'Used clear focal framing and rhythmic visual resets.',
    breakdown: {
      manual: 'Short-form editing, kinetic captions, and sound effects.'
    },
    tools: ['Adobe Premiere Pro', 'After Effects'],
    deliverables: ['9:16 vertical short master']
  },

  // -- 1:1 SQUARE PROJECTS --
  {
    id: 'square-campaign-visual',
    group: 'square',
    format: '1:1',
    isVideo: false,
    title: 'Square Campaign Visual System',
    primaryCategory: 'Graphic Design',
    categories: ['graphic-design', 'advertisements'],
    productionMethod: 'Manual Production',
    projectType: 'Concept Project',
    year: '2025',
    role: 'Visual & Brand Designer',
    thumbnail: 'images/projects/square-design.svg',
    mediaType: 'gallery',
    gallery: [
      {
        src: 'images/projects/square-design.svg',
        caption: '1:1 Square Feed Visual Architecture & Typography Hierarchy'
      }
    ],
    overview: 'Square 1:1 campaign creative system built for feed carousels, paid social placements, and digital brand launches.',
    objective: 'Deliver balanced, mobile-legible static designs that maintain strong visual contrast on small screens.',
    contribution: 'Layout grid architecture, typography hierarchy, color balancing, and asset preparation.',
    approach: 'Paired high-contrast typographic blocks with disciplined negative space.',
    breakdown: {
      manual: 'Vector layout design and typography composition.'
    },
    tools: ['Figma', 'Photoshop', 'Illustrator'],
    deliverables: ['1:1 social creative system']
  },

  // -- ADAPTIVE GRAPHIC DESIGN GALLERY --
  {
    id: 'graphic-design-collection',
    group: 'design',
    designSpan: 'wide',
    format: '16:9',
    isVideo: false,
    title: 'Graphic Design Collection',
    primaryCategory: 'Graphic Design',
    categories: ['graphic-design'],
    productionMethod: 'Manual Production',
    projectType: 'Personal Project',
    year: '2025',
    role: 'Visual & Graphic Designer',
    thumbnail: 'images/projects/brand-design.svg',
    mediaType: 'gallery',
    gallery: [
      {
        src: 'images/projects/brand-design.svg',
        caption: 'Brand Visual System — Typography, Palette & Layout Grid'
      },
      {
        src: 'images/intro-thumb.jpg',
        caption: 'Minimalist Studio Thumbnail & Editorial Typography'
      }
    ],
    overview: 'Visual communication studies spanning campaign graphics, editorial thumbnails, and brand identity systems.',
    objective: 'Establish clear typographic hierarchy and high-contrast visual legibility across static formats.',
    contribution: 'Art direction, typography pairing, grid architecture, and digital exports.',
    approach: 'Prioritized restrained accent colors, crisp alignment, and spacious layout rhythm.',
    breakdown: {
      manual: 'Custom vector grid construction and digital finishing.'
    },
    tools: ['Photoshop', 'Illustrator', 'Figma', 'Canva'],
    deliverables: [
      'Campaign creatives',
      'Thumbnail visual templates'
    ]
  },
  {
    id: 'editorial-poster-series',
    group: 'design',
    designSpan: 'tall',
    format: '4:5',
    isVideo: false,
    title: 'Editorial Poster & Art Direction',
    primaryCategory: 'Graphic Design',
    categories: ['graphic-design', 'advertisements'],
    productionMethod: 'Manual Production',
    projectType: 'Personal Project',
    year: '2025',
    role: 'Graphic Designer',
    thumbnail: 'images/projects/poster-editorial.svg',
    mediaType: 'gallery',
    gallery: [
      {
        src: 'images/projects/poster-editorial.svg',
        caption: '4:5 Portrait Poster Study — Bold Swiss-Inspired Typography'
      }
    ],
    overview: 'Portrait-format editorial poster exploration combining bold Swiss-inspired typography with high-contrast framing.',
    objective: 'Create high-impact print and digital poster compositions with immediate visual punch.',
    contribution: 'Typographic grid design, color blocking, and vector composition.',
    approach: 'Anchored the layout with strong geometric type blocks and minimal accent motifs.',
    breakdown: {
      manual: 'Vector poster composition in Illustrator and Photoshop.'
    },
    tools: ['Illustrator', 'Photoshop', 'Figma'],
    deliverables: ['4:5 editorial poster layout']
  },
  {
    id: 'studio-thumbnail-direction',
    group: 'design',
    designSpan: 'standard',
    format: '16:9',
    isVideo: false,
    title: 'Showreel Thumbnail & Visual Identity',
    primaryCategory: 'Graphic Design',
    categories: ['graphic-design', 'social-content'],
    productionMethod: 'Hybrid Production',
    projectType: 'Personal Project',
    year: '2026',
    role: 'Creative Director & Designer',
    thumbnail: 'images/intro-thumb.jpg',
    mediaType: 'gallery',
    gallery: [
      {
        src: 'images/intro-thumb.jpg',
        caption: '16:9 Minimalist Studio Thumbnail Design'
      }
    ],
    overview: 'Minimalist studio-lit thumbnail visual designed for clean hierarchy, instant readability, and balanced interactive overlay framing.',
    objective: 'Create a bright, refined thumbnail contrast point within a dark editorial portfolio experience.',
    contribution: 'Concept direction, typographic layout planning, and art direction.',
    approach: 'Positioned headline and role metadata cleanly away from the central interactive focal zone.',
    breakdown: {
      manual: 'Layout specification and interactive overlay styling.',
      ai: 'Studio lighting and clean typographic render direction.'
    },
    tools: ['Figma', 'Photoshop'],
    deliverables: ['16:9 custom intro thumbnail']
  }
];

let activeCategory = 'all';
let currentGalleryList = [];
let currentLightboxIdx = 0;

function pauseShowreelIfPlaying() {
  const player = document.getElementById('work-showreel-player');
  const stage = document.getElementById('work-showreel-stage');
  const poster = document.getElementById('work-showreel-poster');
  const resetBtn = document.getElementById('work-showreel-reset');
  const statusEl = document.getElementById('work-showreel-status');
  if (!player || !stage || stage.hidden) return;
  stage.innerHTML = '';
  stage.hidden = true;
  if (poster) poster.hidden = false;
  if (resetBtn) resetBtn.hidden = true;
  if (statusEl) statusEl.textContent = '16:9 Creative Showreel';
}

function createEditorialCardHtml(project, extraClass = '') {
  const ratioClass = project.format === '9:16'
    ? 'thumb-ratio-portrait'
    : project.format === '1:1'
      ? 'thumb-ratio-square'
      : project.format === '4:5'
        ? 'thumb-ratio-poster'
        : 'thumb-ratio-landscape';

  const spanClass = project.designSpan === 'wide'
    ? 'design-span-wide'
    : project.designSpan === 'tall'
      ? 'design-span-tall'
      : '';

  return `
    <article class="editorial-card ${extraClass} ${spanClass}" role="button" tabindex="0"
      onclick="openWorkProject('${project.id}')"
      onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openWorkProject('${project.id}');}">
      <div class="editorial-thumb ${ratioClass}">
        <img src="${project.thumbnail}" alt="${project.title}" loading="lazy" />
        ${project.isVideo ? `
          <span class="editorial-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <polygon points="8.2,5.5 18.8,12 8.2,18.5" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
            </svg>
          </span>` : ''}
      </div>
      <div class="editorial-meta">
        <div class="editorial-meta-main">
          <h3 class="editorial-title">${project.title}</h3>
          <div class="editorial-sub">
            <span>${project.primaryCategory}</span>
            ${project.year ? `<span class="editorial-sep">&middot;</span><span>${project.year}</span>` : ''}
          </div>
        </div>
        <span class="editorial-arrow" aria-hidden="true">&rarr;</span>
      </div>
    </article>
  `;
}

function renderFeaturedEditorial() {
  const lead = PROJECTS_DATA.find(p => p.featuredSlot === 'lead');
  const side1 = PROJECTS_DATA.find(p => p.featuredSlot === 'side-1');
  const side2 = PROJECTS_DATA.find(p => p.featuredSlot === 'side-2');

  const leadEl = document.getElementById('featured-lead-slot');
  const sideEl = document.getElementById('featured-side-slot');
  if (leadEl && lead) {
    leadEl.innerHTML = createEditorialCardHtml(lead, 'featured-lead-card');
  }
  if (sideEl) {
    sideEl.innerHTML = [side1, side2].filter(Boolean).map(p => createEditorialCardHtml(p, 'featured-side-card')).join('');
  }
}

function renderGroupedGalleries(category) {
  const filtered = category === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.categories.includes(category));

  const groups = [
    { key: 'landscape', sectionId: 'gallery-landscape', gridId: 'grid-landscape' },
    { key: 'portrait', sectionId: 'gallery-portrait', gridId: 'grid-portrait' },
    { key: 'square', sectionId: 'gallery-square', gridId: 'grid-square' },
    { key: 'design', sectionId: 'gallery-design', gridId: 'grid-design' }
  ];

  groups.forEach(g => {
    const section = document.getElementById(g.sectionId);
    const grid = document.getElementById(g.gridId);
    if (!section || !grid) return;

    const items = filtered.filter(p => p.group === g.key);
    if (!items.length) {
      section.hidden = true;
      grid.innerHTML = '';
      return;
    }

    section.hidden = false;
    grid.innerHTML = items.map(p => createEditorialCardHtml(p)).join('');
  });

  // Hide square+design wrapper if both are empty
  const squareDesignWrap = document.getElementById('gallery-square-design-wrap');
  const squareSec = document.getElementById('gallery-square');
  const designSec = document.getElementById('gallery-design');
  if (squareDesignWrap && squareSec && designSec) {
    squareDesignWrap.hidden = squareSec.hidden && designSec.hidden;
  }
}

function initWorkFilters() {
  const filterBtns = document.querySelectorAll('.work-filter-btn');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category || 'all';
      activeCategory = cat;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGroupedGalleries(cat);
    });
  });

  if (window.location.hash === '#ai-video-generation') {
    const aiBtn = document.querySelector('.work-filter-btn[data-category="ai-filmmaking"]');
    if (aiBtn) {
      aiBtn.click();
      document.getElementById('explore-work')?.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

function initWorkShowreel() {
  const player = document.getElementById('work-showreel-player');
  const poster = document.getElementById('work-showreel-poster');
  const stage = document.getElementById('work-showreel-stage');
  const playBtn = document.getElementById('work-showreel-play');
  const resetBtn = document.getElementById('work-showreel-reset');
  const fsBtn = document.getElementById('work-showreel-fs');
  const statusEl = document.getElementById('work-showreel-status');
  if (!player || !poster || !stage || !playBtn) return;

  function playShowreel() {
    closeWorkProject();
    const src = player.dataset.videoSrc;
    const embedSrc = player.dataset.embedSrc;
    stage.innerHTML = '';
    if (src) {
      const video = document.createElement('video');
      video.src = src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'none';
      video.addEventListener('ended', () => {
        if (statusEl) statusEl.textContent = 'Showreel Completed';
      });
      stage.appendChild(video);
      video.play().catch(() => {});
    } else if (embedSrc) {
      const iframe = document.createElement('iframe');
      iframe.src = embedSrc;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.title = 'Amaresh Sharma Creative Showreel';
      stage.appendChild(iframe);
    }
    poster.hidden = true;
    stage.hidden = false;
    if (resetBtn) resetBtn.hidden = false;
    if (statusEl) statusEl.textContent = 'Playing Showreel';
  }

  function resetShowreel() {
    stage.innerHTML = '';
    stage.hidden = true;
    poster.hidden = false;
    if (resetBtn) resetBtn.hidden = true;
    if (statusEl) statusEl.textContent = '16:9 Creative Showreel';
  }

  function toggleFs() {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (player.requestFullscreen) player.requestFullscreen();
      else if (player.webkitRequestFullscreen) player.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  }

  document.addEventListener('fullscreenchange', () => {
    const label = fsBtn?.querySelector('span');
    if (label) label.textContent = document.fullscreenElement ? 'Exit Fullscreen' : 'Fullscreen';
  });

  poster.addEventListener('click', playShowreel);
  playBtn.addEventListener('click', e => {
    e.stopPropagation();
    playShowreel();
  });
  if (resetBtn) resetBtn.addEventListener('click', resetShowreel);
  if (fsBtn) fsBtn.addEventListener('click', toggleFs);
}

// -- PROJECT DETAIL MODAL --
function renderModalMedia(project, langIdx = 0) {
  const stage = document.getElementById('detail-media-stage');
  if (!stage) return;

  const ratioClass = project.format === '9:16'
    ? 'detail-media-portrait'
    : project.format === '1:1'
      ? 'detail-media-square'
      : 'detail-media-landscape';

  if (project.mediaType === 'iframe' && project.embedUrl) {
    stage.innerHTML = `
      <div class="detail-media-box ${ratioClass}">
        <iframe src="${project.embedUrl}" title="${project.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
      </div>
    `;
  } else if (project.mediaType === 'localization' && project.languages?.length) {
    const lang = project.languages[langIdx] || project.languages[0];
    let innerMedia = '';
    if (lang.embedType === 'video') {
      innerMedia = `<video src="${lang.src}" poster="${lang.poster || ''}" controls playsinline preload="metadata"></video>`;
    } else {
      innerMedia = `<img src="${lang.src}" alt="${project.title} — ${lang.name}" onclick="openLightbox([{src:'${lang.src}', caption:'${project.title} — ${lang.name}'}], 0)" class="lightbox-trigger" />`;
    }

    stage.innerHTML = `
      <div class="loc-switcher" role="tablist" aria-label="Language versions">
        ${project.languages.map((l, idx) => `
          <button type="button" class="loc-btn ${idx === langIdx ? 'active' : ''}" onclick="switchProjectLanguage('${project.id}', ${idx})">
            <span class="loc-code">${l.code}</span> ${l.name}
          </button>
        `).join('')}
      </div>
      <div class="detail-media-box ${ratioClass}">
        ${innerMedia}
      </div>
      <p class="loc-note">${lang.notes}</p>
    `;
  } else if (project.mediaType === 'gallery' && project.gallery?.length) {
    stage.innerHTML = `
      <div class="detail-gallery-grid">
        ${project.gallery.map((item, idx) => `
          <figure class="detail-gallery-item" onclick="openProjectGalleryLightbox('${project.id}', ${idx})">
            <img src="${item.src}" alt="${item.caption}" />
            <figcaption>${item.caption}</figcaption>
          </figure>
        `).join('')}
      </div>
    `;
  }
}

function switchProjectLanguage(projectId, langIdx) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (project) renderModalMedia(project, langIdx);
}

function openWorkProject(projectId) {
  pauseShowreelIfPlaying();

  const project = PROJECTS_DATA.find(p => p.id === projectId);
  const modal = document.getElementById('work-project-modal');
  const content = document.getElementById('work-detail-content');
  if (!project || !modal || !content) return;

  const infoItems = [
    { label: 'Category', value: project.categories.map(c => CATEGORY_LABELS[c] || c).join(' · ') },
    { label: 'Project Type', value: project.projectType },
    { label: 'Production Method', value: project.productionMethod },
    project.duration ? { label: 'Duration', value: project.duration } : null,
    project.year ? { label: 'Year', value: project.year } : null,
    project.role ? { label: 'Role', value: project.role } : null
  ].filter(Boolean);

  const hasBreakdown = project.breakdown && (project.breakdown.manual || project.breakdown.ai);
  const related = PROJECTS_DATA.filter(
    p => p.id !== project.id && p.categories.some(c => project.categories.includes(c))
  ).slice(0, 3);

  content.innerHTML = `
    <div class="detail-header">
      <div class="detail-subline">${project.primaryCategory}${project.year ? ` &middot; ${project.year}` : ''} &middot; ${project.format}</div>
      <h2 class="detail-title" id="work-modal-title">${project.title}</h2>
      <div class="detail-header-actions">
        <button type="button" class="detail-fs-btn" onclick="fullscreenDetailStage()">Fullscreen View</button>
      </div>
    </div>

    <div class="detail-media-wrap" id="detail-media-stage"></div>

    <div class="detail-info-grid">
      ${infoItems.map(item => `
        <div class="detail-info-cell">
          <span class="detail-info-label">${item.label}</span>
          <span class="detail-info-val">${item.value}</span>
        </div>
      `).join('')}
    </div>

    <div class="detail-sections-grid">
      ${project.overview ? `
        <section class="detail-block">
          <h3>Overview</h3>
          <p>${project.overview}</p>
        </section>` : ''}
      ${project.objective ? `
        <section class="detail-block">
          <h3>Creative Objective</h3>
          <p>${project.objective}</p>
        </section>` : ''}
      ${project.contribution ? `
        <section class="detail-block">
          <h3>My Contribution</h3>
          <p>${project.contribution}</p>
        </section>` : ''}
      ${project.approach ? `
        <section class="detail-block">
          <h3>Creative Approach</h3>
          <p>${project.approach}</p>
        </section>` : ''}
    </div>

    ${hasBreakdown ? `
      <section class="detail-block detail-block-full">
        <h3>Production Breakdown</h3>
        <div class="breakdown-grid">
          ${project.breakdown.manual ? `
            <div class="breakdown-card">
              <span class="breakdown-label">Manual Production</span>
              <p>${project.breakdown.manual}</p>
            </div>` : ''}
          ${project.breakdown.ai ? `
            <div class="breakdown-card">
              <span class="breakdown-label">AI-Assisted Production</span>
              <p>${project.breakdown.ai}</p>
            </div>` : ''}
        </div>
      </section>` : ''}

    <div class="detail-bottom-split">
      ${project.tools?.length ? `
        <section class="detail-block">
          <h3>Tools &amp; Technologies</h3>
          <div class="detail-tools-list">
            ${project.tools.map(t => `<span class="detail-tool-chip">${t}</span>`).join('')}
          </div>
        </section>` : ''}

      ${project.deliverables?.length ? `
        <section class="detail-block">
          <h3>Deliverables</h3>
          <ul class="detail-deliverables">
            ${project.deliverables.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </section>` : ''}
    </div>

    ${related.length ? `
      <section class="detail-block detail-block-full detail-related">
        <h3>Related Work</h3>
        <div class="related-grid">
          ${related.map(r => `
            <button type="button" class="related-card" onclick="openWorkProject('${r.id}')">
              <img src="${r.thumbnail}" alt="${r.title}" />
              <div>
                <span class="related-cat">${r.primaryCategory} &middot; ${r.format}</span>
                <strong>${r.title}</strong>
              </div>
            </button>
          `).join('')}
        </div>
      </section>` : ''}
  `;

  renderModalMedia(project, 0);
  modal.hidden = false;
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function closeWorkProject() {
  const modal = document.getElementById('work-project-modal');
  const stage = document.getElementById('detail-media-stage');
  if (stage) {
    stage.querySelectorAll('video').forEach(v => v.pause());
    stage.innerHTML = '';
  }
  if (modal && !modal.hidden) {
    modal.hidden = true;
    document.body.style.overflow = '';
  }
}

function fullscreenDetailStage() {
  const stage = document.getElementById('detail-media-stage');
  if (!stage) return;
  const target = stage.querySelector('.detail-media-box') || stage;
  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    if (target.requestFullscreen) target.requestFullscreen();
    else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
}

// -- LIGHTBOX --
function openLightbox(items, startIdx = 0) {
  const lb = document.getElementById('work-lightbox');
  if (!lb || !items?.length) return;
  currentGalleryList = items;
  currentLightboxIdx = startIdx;
  updateLightboxView();
  lb.hidden = false;
}

function openProjectGalleryLightbox(projectId, idx) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (project?.gallery) openLightbox(project.gallery, idx);
}

function updateLightboxView() {
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  const item = currentGalleryList[currentLightboxIdx];
  if (!img || !item) return;
  img.src = item.src;
  img.alt = item.caption || 'Project artwork';
  if (cap) cap.textContent = item.caption || '';
}

function stepLightbox(dir) {
  if (!currentGalleryList.length) return;
  currentLightboxIdx = (currentLightboxIdx + dir + currentGalleryList.length) % currentGalleryList.length;
  updateLightboxView();
}

function closeLightbox() {
  const lb = document.getElementById('work-lightbox');
  if (lb) lb.hidden = true;
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const lb = document.getElementById('work-lightbox');
    if (lb && !lb.hidden) {
      closeLightbox();
      return;
    }
    closeWorkProject();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initWorkShowreel();
  renderFeaturedEditorial();
  renderGroupedGalleries('all');
  initWorkFilters();
});
