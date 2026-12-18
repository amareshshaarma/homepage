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

const AI_STORY_TOOLS = [
  'Claude',
  'ChatGPT',
  'Google Flow',
  'Magnific',
  'HeyGen',
  'Higgsfield',
  'Adobe Premiere Pro'
];

const FEATURED_PROJECT_IDS = new Set([
  'corporate-brand-film',
  'tech-review-edit',
  'multilingual-ai-video',
  'agentic-creative-pipeline',
  'motivational-montage',
  'graphic-design-collection'
]);

function buildDriveVideo({
  id,
  group,
  format,
  title,
  primaryCategory,
  categories,
  thumbnail,
  driveId,
  overview,
  howMade,
  tools,
  deliverables
}) {
  const defaultTools = id.startsWith('frnd-story-') ? AI_STORY_TOOLS : undefined;
  return {
    id,
    group,
    format,
    isVideo: true,
    title,
    primaryCategory,
    categories,
    thumbnail,
    mediaType: 'iframe',
    embedUrl: `https://drive.google.com/file/d/${driveId}/preview`,
    overview,
    ...(howMade ? { howMade } : {}),
    ...((tools || defaultTools) ? { tools: tools || defaultTools } : {}),
    ...(deliverables ? { deliverables } : {})
  };
}

function buildDriveReel(opts) {
  return buildDriveVideo({ ...opts, group: 'portrait', format: '9:16' });
}

const PROJECTS_DATA = [
  // -- 16:9 LANDSCAPE PROJECTS --
  {
    id: 'corporate-brand-film',
    featuredSlot: 'lead',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Corporate Talks',
    primaryCategory: 'Corporate Films',
    categories: ['corporate'],
    projectType: 'Professional Work',
    year: '2025',
    role: 'Creative Producer & Lead Editor',
    thumbnail: 'images/projects/corporate-film.svg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1S9pzt-Z9y8ZJbRWJXAs1MPVszsJoDbD6/preview',
    overview: 'A narrative-driven corporate conversation and culture episode structured to communicate team voices, leadership perspective, and workplace identity.',
    objective: 'Deliver an engaging, polished corporate talk format suitable for employer branding and internal/external communication.',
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
    projectType: 'Client Work',
    year: '2025',
    role: 'Lead Video Editor & Motion Designer',
    thumbnail: 'images/projects/frnd-product-motion-thumb.png',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1Br-awTtC6gJ7vb7kiBPRbg0vdR0zQChd/preview',
    overview: 'A 16:9 product motion explainer for the FRND social discovery app, showcasing Private Training Rooms, regional language audio/video call rooms (Hindi, English, Telugu), and room types including Training Room, Loveskool by FRND, and FRND Chat.',
    howMade: 'Built phone UI mockups in Figma, animated floating profile call cards and multi-room screen transitions with sculpted speed graphs and kinetic typography in Adobe After Effects, and mixed SFX & music cues in Adobe Premiere Pro.',
    tools: ['Adobe After Effects', 'Adobe Premiere Pro', 'Figma'],
    deliverables: [
      '16:9 1080p product motion explainer',
      'Custom product thumbnail artwork'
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
    projectType: 'Experimental Project',
    duration: '02:19',
    playerFormat: '9:16 · 6 Languages',
    year: '2026',
    role: 'AI Localization & Audio-Visual Producer',
    featuredThumbnail: 'images/projects/ai-localization.svg',
    thumbnail: 'images/thumbs/multilingual-spiderman.jpg',
    mediaType: 'localization',
    languages: [
      {
        code: 'EN',
        name: 'English',
        notes: 'English localized dub matching the 8,352-frame (60 fps) master timeline.',
        src: 'Videos/localized/en.mp4'
      },
      {
        code: 'HI',
        name: 'Hindi (Original)',
        notes: 'Verified original Hindi dialogue track, speaker cadence reference, and clean timing anchor.',
        src: 'Videos/localized/hi.mp4'
      },
      {
        code: 'TA',
        name: 'Tamil',
        notes: 'Timing-aligned Tamil voice adaptation synchronized frame-for-frame with the master cut.',
        src: 'Videos/localized/ta.mp4'
      },
      {
        code: 'TE',
        name: 'Telugu',
        notes: 'Dialogue-adapted Telugu dubbing preserving emotional pacing and visual cues.',
        src: 'Videos/localized/te.mp4'
      },
      {
        code: 'KN',
        name: 'Kannada',
        notes: 'Regional Kannada voice synthesis mixed to match music and SFX stems.',
        src: 'Videos/localized/kn.mp4'
      },
      {
        code: 'ML',
        name: 'Malayalam',
        notes: 'Malayalam localized track synchronized across the full 2m 19s runtime.',
        src: 'Videos/localized/ml.mp4'
      }
    ],
    overview: 'An animated Spider-Man vertical storytelling film featuring illustrated action shots and character Polaroid sequences, localized across Hindi (Original), English, Tamil, Telugu, Kannada, and Malayalam with instant mid-playback language switching.',
    howMade: 'Separated dialogue from music and SFX stems for localized AI voice generation, verified an identical 8,352-frame (60 fps) timeline across all six MP4 tracks, and engineered a double-buffered HTML5 switcher that preserves exact timestamps, volume, mute state, and playback speed without blank flashes.',
    tools: ['ElevenLabs', 'HeyGen', 'Descript', 'Adobe Audition', 'Adobe Premiere Pro'],
    deliverables: [
      '6 synchronized localized MP4 tracks (EN, HI, TA, TE, KN, ML)',
      'Double-buffered HTML5 language switcher player'
    ]
  },
  {
    id: 'travel-vlog-cinematic',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Corporate Lifestyle',
    primaryCategory: 'Corporate Films',
    categories: ['corporate', 'social-content'],
    projectType: 'Professional Work',
    year: '2025',
    role: 'Editor & Colorist',
    thumbnail: 'images/projects/corporate-film.svg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1Ku_h4S6YELmVTERCmJTPG6csod4xoLfw/preview',
    overview: 'A workplace culture and corporate lifestyle video highlighting everyday team values, etiquette, and authentic office moments.',
    objective: 'Present workplace culture in a relatable, engaging visual narrative for employer branding.',
    contribution: 'Story assembly, rhythmic pacing, sound design, and color grading.',
    approach: 'Kept natural team interactions front and center with clean transitions and balanced audio.',
    breakdown: {
      manual: 'Narrative editing, sound design, and color grading.'
    },
    tools: ['DaVinci Resolve', 'Adobe Premiere Pro', 'Adobe Audition'],
    deliverables: ['16:9 corporate lifestyle film']
  },
  {
    id: 'motivational-montage',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'High-Impact Story Montage',
    primaryCategory: 'Advertisements',
    categories: ['advertisements', 'social-content'],
    projectType: 'Client Work',
    year: '2025',
    role: 'Video Editor & Sound Designer',
    thumbnail: 'images/thumbs/1gx25MkEQBSAN6IsVEDlKXGbiAdWEG-Xu.jpg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1gx25MkEQBSAN6IsVEDlKXGbiAdWEG-Xu/preview',
    overview: 'A high-energy storytelling montage built around NBA arena highlights, crescendo music phrasing, punchy sound risers, and beat-driven momentum.',
    howMade: 'Cut high-impact visual moments on percussive beats in Adobe Premiere Pro, layered kinetic accents in After Effects, and mixed risers & dialogue ducking in Adobe Audition.',
    tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Audition'],
    deliverables: ['16:9 montage master', 'Synced music & SFX stems']
  },
  {
    id: 'podcast-full-episode',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Corporate Events',
    primaryCategory: 'Corporate Films',
    categories: ['corporate', 'social-content'],
    projectType: 'Professional Work',
    year: '2025',
    role: 'Video Editor & Producer',
    thumbnail: 'images/thumbs/1Q9RBq9qBUqiy10lV6_cXiXDqcnuw_Sv8.jpg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/1Q9RBq9qBUqiy10lV6_cXiXDqcnuw_Sv8/preview',
    overview: 'Corporate event coverage and highlights showcasing team engagement, candid moments, and structured visual storytelling.',
    objective: 'Capture event atmosphere and organizational spirit in a crisp, share-ready 16:9 feature.',
    contribution: 'Highlight selection, narrative sequencing, dialogue cleanup, and music pacing.',
    approach: 'Combined candid reactions and key event moments into a cohesive celebratory rhythm.',
    breakdown: {
      manual: 'Event highlight assembly, audio balancing, and color correction.'
    },
    tools: ['Adobe Premiere Pro', 'Adobe Audition', 'DaVinci Resolve'],
    deliverables: ['16:9 corporate event feature']
  },
  {
    id: 'agentic-creative-pipeline',
    group: 'landscape',
    format: '16:9',
    isVideo: true,
    title: 'Agentic AI Production Pipeline',
    primaryCategory: 'AI Workflows',
    categories: ['ai-workflows'],
    projectType: 'Experimental Project',
    year: '2026',
    role: 'Creative Technologist',
    thumbnail: 'images/projects/creative-tech-intro-thumb.png',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/18j2_8NvoUpjJ42Ece8y9PtNwiPAiv3l4/preview',
    overview: 'An introduction film showcasing Creative Technology & Automation—visualizing dynamic LUMA product ad prototyping cards connected through agentic task routing, MCP tool integrations, APIs, and programmable video pipelines.',
    howMade: 'Architected automated prompt-to-video prototypes using Claude, Codex, MCP integrations, and Remotion, animated the node-graph workflow diagram and status states ("Planning tasks...", "Ready for Review") in After Effects, and edited the 16:9 presentation cut.',
    tools: ['Claude', 'OpenAI Codex', 'Google Antigravity', 'MCP', 'Remotion', 'Adobe After Effects'],
    deliverables: [
      '16:9 1080p Creative Technology intro video',
      'Automated creative workflow architecture'
    ]
  },

  // -- FACELESS 16:9 LANDSCAPE FILMS (REVEALED AFTER SEE MORE) --
  ...[
    {
      id: 'faceless-ankit-gupta',
      group: 'landscape',
      format: '16:9',
      title: 'Ankit Gupta — Creator Story',
      primaryCategory: 'Social Content',
      categories: ['social-content', 'motion-design'],
      thumbnail: 'images/thumbs/1mLyztYV2PRxV4B2FfP0-HaQ-gebZBgLT.jpg',
      driveId: '1mLyztYV2PRxV4B2FfP0-HaQ-gebZBgLT',
      overview: '16:9 documentary-style faceless storytelling film edited with archival visual pacing and clean audio mix.'
    },
    {
      id: 'faceless-top-10-blocks',
      group: 'landscape',
      format: '16:9',
      title: 'Top 10 Blocks — Visual Breakdown',
      primaryCategory: 'Motion Design',
      categories: ['motion-design', 'social-content'],
      thumbnail: 'images/thumbs/1JsnZTONkJmi4RIGXKJuheStyE02neARx.jpg',
      driveId: '1JsnZTONkJmi4RIGXKJuheStyE02neARx',
      overview: 'Ranked 16:9 countdown visual feature combining dynamic B-roll assembly, motion callouts, and retention editing.'
    },
    {
      id: 'faceless-yg-media',
      group: 'landscape',
      format: '16:9',
      title: 'YG Media — Documentary Feature',
      primaryCategory: 'Advertisements',
      categories: ['advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1MesLxCWcbiDvdhsTUIxrO47akzvmCDyX.jpg',
      driveId: '1MesLxCWcbiDvdhsTUIxrO47akzvmCDyX',
      overview: 'Wide-format faceless digital story crafted around crisp voiceover flow, B-roll layering, and sound design.'
    },
    {
      id: 'faceless-ipl-video',
      group: 'landscape',
      format: '16:9',
      title: 'IPL Highlights — Sports Story',
      primaryCategory: 'Social Content',
      categories: ['social-content', 'advertisements'],
      thumbnail: 'images/projects/corporate-film.svg',
      driveId: '1IQuMDhsI2YdkvLrpyWg4IkO5_hyNBbQh',
      overview: '16:9 cricket storytelling edit structured with rhythmic match highlights and energetic audio cues.'
    },
    {
      id: 'anim-nico',
      group: 'landscape',
      format: '16:9',
      title: 'Nico',
      primaryCategory: 'Motion Design',
      categories: ['motion-design', 'ai-filmmaking'],
      thumbnail: 'images/projects/motion-explainer.svg',
      driveId: '1hSfS-NEMpB4xhZvj_E4O6VyEpl0RNvY2',
      overview: 'Extended horizontal Animation x AI character storytelling film combining motion design craft and generative visuals.'
    },
    {
      id: 'faceless-money-trap',
      group: 'landscape',
      format: '16:9',
      title: 'Money Trap — Faceless Finance Story',
      primaryCategory: 'Advertisements',
      categories: ['advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1NtwN1hWp0Od_P8IbBXbVs0qtuuvrE2Cl.jpg',
      driveId: '1NtwN1hWp0Od_P8IbBXbVs0qtuuvrE2Cl',
      overview: '16:9 faceless finance narrative built around visual storytelling, desk-prop cinematics, and voiceover pacing.'
    }
  ].map(buildDriveVideo),

  // -- 9:16 PORTRAIT PROJECTS --

  // -- ANIMATION x AI (9:16 DRIVE REELS) --
  ...[
    {
      id: 'anim-batman-frnd',
      title: 'Batman x FRND',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'motion-design', 'social-content'],
      thumbnail: 'images/thumbs/1i8bJCdnVr05n30mKdlOoIs3INQ_6koUs.jpg',
      driveId: '1i8bJCdnVr05n30mKdlOoIs3INQ_6koUs',
      overview: 'Character-driven Animation x AI vertical reel blending superhero visual styling with motion graphics and social storytelling.'
    },
    {
      id: 'anim-deadpool-frnd',
      title: 'Deadpool x FRND',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'motion-design', 'social-content'],
      thumbnail: 'images/thumbs/1hpT7DncZ74fo2OpUcY-RsQvEFCq8qbgM.jpg',
      driveId: '1hpT7DncZ74fo2OpUcY-RsQvEFCq8qbgM',
      overview: 'Fast-paced Animation x AI vertical reel featuring stylized character animation, snappy cuts, and rhythmic sound design.'
    },
    {
      id: 'anim-ironman-frnd',
      title: 'Iron Man x FRND',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'motion-design', 'social-content'],
      thumbnail: 'images/thumbs/19UeVLbbZMwT0whMhuREFZqI-gqQ7r4jq.jpg',
      driveId: '19UeVLbbZMwT0whMhuREFZqI-gqQ7r4jq',
      overview: 'Sci-fi HUD and AI animation vertical piece crafted for high-energy brand storytelling.'
    },
    {
      id: 'anim-mausam-dosti-ka',
      title: 'Mausam Dosti Ka',
      primaryCategory: 'Motion Design',
      categories: ['motion-design', 'ai-filmmaking', 'social-content'],
      thumbnail: 'images/thumbs/1FagzY9dPAmFpnJHkAfa48c0KEhZFz8QI.jpg',
      driveId: '1FagzY9dPAmFpnJHkAfa48c0KEhZFz8QI',
      overview: 'Narrative Animation x AI short celebrating friendship through stylized visuals and atmospheric audio.'
    },
    {
      id: 'anim-thanos-frnd',
      title: 'Thanos x FRND',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'motion-design', 'social-content'],
      thumbnail: 'images/thumbs/1FkKDFFkmM9LRjQne523yenT28pdVDlhO.jpg',
      driveId: '1FkKDFFkmM9LRjQne523yenT28pdVDlhO',
      overview: 'Cinematic Animation x AI character crossover reel built with dynamic compositing and sound punch.'
    },

    // -- FRND AI STORYTELLING (9:16 DRIVE REELS) --
    {
      id: 'frnd-story-wild-boardroom',
      title: 'Wild Boardroom — AI Narrative',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1oZyGDncrj_7YemyWwss1aAD7PKQxVaR_.jpg',
      driveId: '1oZyGDncrj_7YemyWwss1aAD7PKQxVaR_',
      overview: 'Vertical AI storytelling ad creative featuring stylized boardroom animal characters with expressive dialogue delivery and hook-first social pacing.',
      howMade: 'Generated expressive character visuals and lip-synced performances using Claude, ChatGPT, Google Flow, Magnific, HeyGen, and Higgsfield, then assembled the final rhythm and cut cleanly in Adobe Premiere Pro.',
      tools: AI_STORY_TOOLS,
      deliverables: ['9:16 vertical AI character reel', 'Matched dialogue & narrative cut']
    },
    {
      id: 'frnd-story-shayari-room',
      title: 'FRND Shayari Room — AI Story',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1Dmfg7he-6KC-b6-2ijraC_Fav7-jue_x.jpg',
      driveId: '1Dmfg7he-6KC-b6-2ijraC_Fav7-jue_x',
      overview: 'Vertical AI storytelling ad variation exploring conversational narrative pacing and warm studio lighting.'
    },
    {
      id: 'frnd-story-campus-serpents',
      title: 'Campus Serpents — AI Story',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/14h_kE7CXsfVc7EmwOjqVLQgXkL5P8cIA.jpg',
      driveId: '14h_kE7CXsfVc7EmwOjqVLQgXkL5P8cIA',
      overview: 'Refined vertical AI narrative cut iterating on character animation, hook retention, and visual continuity.'
    },
    {
      id: 'frnd-story-golden-kingdom',
      title: 'Golden Kingdom — AI World Film',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1_DtLUyGOANKc6oUAwDtcZunQ1AzItSBQ.jpg',
      driveId: '1_DtLUyGOANKc6oUAwDtcZunQ1AzItSBQ',
      overview: 'Aerial world-building AI storytelling sequence testing visual scale and spoken narrative rhythm.'
    },
    {
      id: 'frnd-story-standup-spotlight-1',
      title: 'Stand-Up Spotlight — Cut I',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1UQ9UUxeuu0TLERtu3SqbdBCmrA0YBxaJ.jpg',
      driveId: '1UQ9UUxeuu0TLERtu3SqbdBCmrA0YBxaJ',
      overview: 'Vertical AI storytelling episode built with stage-lit character framing and social ad pacing.'
    },
    {
      id: 'frnd-story-titu-ka-gyaan',
      title: 'Titu Ka Gyaan — AI Episode',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1_rt-eybdGZNN0AjswyJpCxnbDNI9lihY.jpg',
      driveId: '1_rt-eybdGZNN0AjswyJpCxnbDNI9lihY',
      overview: 'Conversational chai-stall AI film focusing on dialogue pacing, character warmth, and sound clarity.'
    },
    {
      id: 'frnd-story-mohalla-chronicles',
      title: 'Mohalla Chronicles — AI Short',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/182jIg0mC-yA2OcmCg_Sza0cwbOJN8ska.jpg',
      driveId: '182jIg0mC-yA2OcmCg_Sza0cwbOJN8ska',
      overview: 'Slice-of-life vertical AI narrative cut crafted for social storytelling campaigns.'
    },
    {
      id: 'frnd-story-wallbreaker-vfx',
      title: 'Wallbreaker Entry — AI VFX Cut',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1aisHENsU5tMLgLigAIZq8FCgPzm49fDR.jpg',
      driveId: '1aisHENsU5tMLgLigAIZq8FCgPzm49fDR',
      overview: 'Action-driven AI storytelling campaign cut uniting VFX destruction and punchy pacing.'
    },
    {
      id: 'frnd-story-standup-spotlight-2',
      title: 'Stand-Up Spotlight — Cut II',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1YL6UjgGaUHjoZHGlsMF4W-CcoEe_Po7i.jpg',
      driveId: '1YL6UjgGaUHjoZHGlsMF4W-CcoEe_Po7i',
      overview: 'Extended vertical stand-up comedy cut exploring expressive delivery and generative lighting transitions.'
    },
    {
      id: 'frnd-story-tarot-reading',
      title: 'Tarot Reading — Character Film',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1kUpRSnIj9MnjEphxSTZn69hSnl_OUZ2M.jpg',
      driveId: '1kUpRSnIj9MnjEphxSTZn69hSnl_OUZ2M',
      overview: 'Atmospheric vertical AI storytelling film centered on tarot character dialogue and close-up framing.'
    },
    {
      id: 'frnd-story-week-one',
      title: 'Week One — Creator Story',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1_VHecmDvvMqgCJWK_nXHrFtxnVOOk0bM.jpg',
      driveId: '1_VHecmDvvMqgCJWK_nXHrFtxnVOOk0bM',
      overview: 'Tight vertical cutdown tailored for relatable creator transformation storytelling and mobile retention.'
    },
    {
      id: 'frnd-story-monochrome-portrait',
      title: 'Monochrome Portrait — AI Cinema',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/16sFbVmhKkqazrk1lsQ415aNospvu063W.jpg',
      driveId: '16sFbVmhKkqazrk1lsQ415aNospvu063W',
      overview: 'High-contrast monochrome AI character study blending dramatic voiceover with close-up generative shots.'
    },
    {
      id: 'frnd-story-mythic-council',
      title: 'Mythic Council — AI Episode II',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1X3bZuI9SGQo_o1Sx_UDjaSv-bslbFMpT.jpg',
      driveId: '1X3bZuI9SGQo_o1Sx_UDjaSv-bslbFMpT',
      overview: 'Multi-character AI storytelling cut refined for dramatic beats and stylized visual polish.'
    },
    {
      id: 'frnd-story-village-host',
      title: 'Village Host — Narrative Cut',
      primaryCategory: 'AI Filmmaking',
      categories: ['ai-filmmaking', 'advertisements', 'social-content'],
      thumbnail: 'images/thumbs/1404YKK-8DPaSvY_Ko70b8R45AfsGAHfd.jpg',
      driveId: '1404YKK-8DPaSvY_Ko70b8R45AfsGAHfd',
      overview: 'Outdoor location-styled vertical AI storytelling piece driven by natural spoken performance.'
    }
  ].map(buildDriveReel),
  ...[
    // -- FACELESS 9:16 REELS (AFTER SEE MORE) --
    {
      id: 'faceless-looksmaxxing-reel',
      title: 'Looksmaxxing — Visual Cut',
      primaryCategory: 'Social Content',
      categories: ['social-content', 'motion-design'],
      thumbnail: 'images/thumbs/1rwi3-jvSofHdbDPR85gb2SNcBrfA6DVA.jpg',
      driveId: '1rwi3-jvSofHdbDPR85gb2SNcBrfA6DVA',
      overview: '9:16 faceless vertical edit utilizing fast visual hooks and punchy motion timing.'
    },
    {
      id: 'faceless-reels-097',
      title: 'Creator Hook — Short Reel',
      primaryCategory: 'Social Content',
      categories: ['social-content', 'motion-design'],
      thumbnail: 'images/thumbs/12evcHp86QgNuFT1Kq3Cbt9raQBSnO-2o.jpg',
      driveId: '12evcHp86QgNuFT1Kq3Cbt9raQBSnO-2o',
      overview: '9:16 engaging creator hook reel paced with bold kinetic captions and retention cuts.'
    },
    {
      id: 'faceless-tanishq',
      title: 'Tanishq — Luxury Jewelry Reel',
      primaryCategory: 'Advertisements',
      categories: ['advertisements', 'social-content'],
      thumbnail: 'images/projects/portrait-social.svg',
      driveId: '1KAbIoKqd_GKfRR3XWoVcbcc0DYLpF_Yg',
      overview: 'Vertical luxury jewelry visual story showcasing elegant framing and refined commercial pacing.'
    },

    // -- CORP EVENTS 9:16 REELS (AFTER SEE MORE) --
    {
      id: 'corp-events-blood-donation',
      title: 'Blood Donation Drive — Corp Events',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1ULEKkSiWaegKbAYvWZHlOm3s7hKagaIu.jpg',
      driveId: '1ULEKkSiWaegKbAYvWZHlOm3s7hKagaIu',
      overview: 'Corporate CSR blood donation drive reel highlighting team participation and workplace empathy.'
    },
    {
      id: 'corp-events-eq6',
      title: 'Workplace Voices — Episode 06',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1C65-kQFMiUg2WUh6ilsFgYbEHgt-rqih.jpg',
      driveId: '1C65-kQFMiUg2WUh6ilsFgYbEHgt-rqih',
      overview: 'Short-form corporate event highlight capturing candid team conversations and stage moments.'
    },
    {
      id: 'corp-events-techsparks-karan',
      title: 'TechSparks Karan — Event Reel',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1hk-9sP4WVPSoralcDE8sopMl26mpolv2.jpg',
      driveId: '1hk-9sP4WVPSoralcDE8sopMl26mpolv2',
      overview: 'Vertical keynote and TechSparks conference reel edited for fast-paced leadership storytelling.'
    },
    {
      id: 'corp-events-testimonial-ep8',
      title: 'Team Spotlight — Testimonial Ep 08',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1V-Y9X4JRj4j9SysfIajZoI-YlQbNY8gz.jpg',
      driveId: '1V-Y9X4JRj4j9SysfIajZoI-YlQbNY8gz',
      overview: 'Employer branding vertical testimonial sharing employee growth and team culture.'
    },
    {
      id: 'corp-events-testimonial-ep9',
      title: 'Team Spotlight — Testimonial Ep 09',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1gXX9pq4Mfp3_Kz6gbBzK4qDAm0yQJkJz.jpg',
      driveId: '1gXX9pq4Mfp3_Kz6gbBzK4qDAm0yQJkJz',
      overview: 'Employee perspective vertical film edited with clean sound mixing and natural visual pacing.'
    },
    {
      id: 'corp-events-testimonials',
      title: 'Culture Stories — Testimonials',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/12LLHZqgSNcldrDylIvf3xFvAZYpnUOC3.jpg',
      driveId: '12LLHZqgSNcldrDylIvf3xFvAZYpnUOC3',
      overview: 'Multi-voice corporate testimonial reel crafted for social employer branding campaigns.'
    },
    {
      id: 'corp-events-testimonial-reel-3',
      title: 'Employee Reflections — Cut III',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1AZfCUfaEmONUAExPs_q0oH06WmlaDc00.jpg',
      driveId: '1AZfCUfaEmONUAExPs_q0oH06WmlaDc00',
      overview: 'Concise vertical team testimonial cut focused on clarity and authentic delivery.'
    }
  ].map(buildDriveReel),
  {
    id: 'vertical-retention-reel',
    group: 'portrait',
    format: '9:16',
    isVideo: true,
    title: 'Vertical Retention Edit',
    primaryCategory: 'Social Content',
    categories: ['social-content', 'motion-design'],
    thumbnail: 'images/thumbs/18bSgqkmZ3l6eqXTrH47I4e4-aTDeCWX5.jpg',
    mediaType: 'iframe',
    embedUrl: 'https://drive.google.com/file/d/18bSgqkmZ3l6eqXTrH47I4e4-aTDeCWX5/preview'
  },
  // -- CORP FUN 9:16 REELS (VERY LAST IN PORTRAIT SECTION AFTER SEE MORE) --
  ...[
    {
      id: 'corp-fun-badminton',
      title: 'Badminton Match — Corp Fun',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1snOOoZGi4OadLcDLpmnKROEJqZeU7W40.jpg',
      driveId: '1snOOoZGi4OadLcDLpmnKROEJqZeU7W40',
      overview: 'High-energy office badminton tournament recap capturing rally highlights and team camaraderie.'
    },
    {
      id: 'corp-fun-dating-tester',
      title: 'Dating a Tester Ep 04 — Corp Fun',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1VxrIuGPuZg9QZUVpaL40c5YutYG-ePOV.jpg',
      driveId: '1VxrIuGPuZg9QZUVpaL40c5YutYG-ePOV',
      overview: 'Playful workplace comedy reel capturing relatable tech-team humor and rhythmic reaction cuts.'
    },
    {
      id: 'corp-fun-devil-circuit',
      title: 'Devil\'s Circuit Challenge — Corp Fun',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1-agpd5JKjYYm_SYgplP5oGGIPpmNeQ-x.jpg',
      driveId: '1-agpd5JKjYYm_SYgplP5oGGIPpmNeQ-x',
      overview: 'Action-packed team obstacle challenge highlight reel set to upbeat percussion and quick cuts.'
    },
    {
      id: 'corp-fun-eod-ep06',
      title: 'End of Day Ep 06 — Corp Fun',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1efmbDQgeedGCZjyrtEGuPe8PCTrhCfCP.jpg',
      driveId: '1efmbDQgeedGCZjyrtEGuPe8PCTrhCfCP',
      overview: 'Candid end-of-day office banter and workplace culture short cut for employer branding.'
    },
    {
      id: 'corp-fun-football',
      title: 'Corporate Football — Corp Fun',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1dxiA7pcZVHAXCDQk3KlEs7-6X-fjNUT5.jpg',
      driveId: '1dxiA7pcZVHAXCDQk3KlEs7-6X-fjNUT5',
      overview: 'Weekend corporate football match reel blending fast-cut match action and team celebration.'
    },
    {
      id: 'corp-fun-tug-of-war',
      title: 'Tug of War — Corp Fun',
      primaryCategory: 'Corporate Films',
      categories: ['corporate', 'social-content'],
      thumbnail: 'images/thumbs/1pVL1VVDMvnB_T2tPmb2yRIiXZawrD-nX.jpg',
      driveId: '1pVL1VVDMvnB_T2tPmb2yRIiXZawrD-nX',
      overview: 'Team-building tug of war competition reel capturing competitive energy and crowd cheers.'
    }
  ].map(buildDriveReel),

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
    thumbnail: 'images/thumbs/1QInkjGj3P4rmW08yl7CkBQ1SN0MQGqYz.jpg',
    mediaType: 'documents',
    overview: 'A self-initiated visual identity and campaign design system created for Orren, an audio hardware brand featuring metallic & matte-brown over-ear headphones, campaign key visuals, geometric monogram construction, curved acoustic wave graphics, and brand guidelines.',
    howMade: 'Built custom circular brand mark geometry, charcoal-and-orange color hierarchy, modern grotesque typography scales, and product hero mockups across Figma, Illustrator, and Photoshop before structuring both Campaign Visual & Brand System and Orren Brand Guidelines (Edition 01).',
    tools: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop'],
    deliverables: [
      'Campaign Visual & Brand System presentation deck',
      'Orren Brand Guidelines (Edition 01)'
    ],
    documents: [
      {
        title: 'Campaign Visual & Brand System',
        embedUrl: 'https://drive.google.com/file/d/1QInkjGj3P4rmW08yl7CkBQ1SN0MQGqYz/preview'
      },
      {
        title: 'Orren Brand Guidelines',
        embedUrl: 'https://drive.google.com/file/d/1tpz1EjAgAdgVVlhcvN-YXAvR2Td3ik4d/preview'
      }
    ]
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
    thumbnail: 'images/intro-thumb.jpg',
    mediaType: 'gallery',
    gallery: [
      {
        src: 'images/intro-thumb.jpg',
        caption: '16:9 Minimalist Studio Thumbnail Design'
      }
    ]
  }
];

let activeCategory = 'all';
let landscapeExpanded = false;
let portraitExpanded = false;
let currentGalleryList = [];
let currentLightboxIdx = 0;
let activeLocalizationPlayer = null;

function destroyLocalizationPlayer() {
  if (activeLocalizationPlayer) {
    activeLocalizationPlayer.destroy();
    activeLocalizationPlayer = null;
  }
}

function pauseShowreelIfPlaying() {
  ['work-showreel-player', 'intro-player'].forEach(prefixId => {
    const isHome = prefixId === 'intro-player';
    const player = document.getElementById(prefixId);
    const stage = document.getElementById(isHome ? 'intro-stage' : 'work-showreel-stage');
    const poster = document.getElementById(isHome ? 'intro-poster' : 'work-showreel-poster');
    const resetBtn = document.getElementById(isHome ? 'intro-reset-btn' : 'work-showreel-reset');
    const statusEl = document.getElementById(isHome ? 'intro-status' : 'work-showreel-status');
    if (!player || !stage || stage.hidden) return;
    stage.innerHTML = '';
    stage.hidden = true;
    if (poster) poster.hidden = false;
    if (resetBtn) resetBtn.hidden = true;
    if (statusEl) statusEl.textContent = isHome ? '16:9 Cinematic Player' : '16:9 Creative Showreel';
  });
}

function createEditorialCardHtml(project, extraClass = '', isFeatured = false) {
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
      : project.designSpan === 'standard'
        ? 'design-span-standard'
        : '';

  const targetId = project.projectId || project.id;
  const thumbSrc = (isFeatured && project.featuredThumbnail) ? project.featuredThumbnail : project.thumbnail;

  return `
    <article class="editorial-card ${extraClass} ${spanClass}" role="button" tabindex="0"
      onclick="openWorkProject('${targetId}', ${isFeatured ? 'true' : 'false'})"
      onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openWorkProject('${targetId}', ${isFeatured ? 'true' : 'false'});}">
      <div class="editorial-thumb ${ratioClass}">
        <img src="${thumbSrc}" alt="${project.title}" loading="lazy" />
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
          </div>
        </div>
        <span class="editorial-arrow" aria-hidden="true">&rarr;</span>
      </div>
    </article>
  `;
}

const FEATURED_EXTRA_PROJECTS = [
  {
    projectId: 'agentic-creative-pipeline',
    format: '16:9',
    isVideo: true,
    title: 'Intelligent Production Workflow',
    primaryCategory: 'Creative Automation',
    thumbnail: 'images/projects/creative-tech-intro-thumb.png'
  },
  {
    projectId: 'motivational-montage',
    format: '16:9',
    isVideo: true,
    title: 'High-Impact Story Montage',
    primaryCategory: 'Advertisements',
    thumbnail: 'images/thumbs/1gx25MkEQBSAN6IsVEDlKXGbiAdWEG-Xu.jpg'
  },
  {
    projectId: 'graphic-design-collection',
    format: '16:9',
    isVideo: false,
    title: 'Campaign Visual & Brand System',
    primaryCategory: 'Brand & Graphic Design',
    thumbnail: 'images/thumbs/1QInkjGj3P4rmW08yl7CkBQ1SN0MQGqYz.jpg'
  }
];

function renderFeaturedEditorial() {
  const lead = PROJECTS_DATA.find(p => p.featuredSlot === 'lead');
  const side1 = PROJECTS_DATA.find(p => p.featuredSlot === 'side-1');
  const side2 = PROJECTS_DATA.find(p => p.featuredSlot === 'side-2');

  const leadEl = document.getElementById('featured-lead-slot');
  const sideEl = document.getElementById('featured-side-slot');
  const extraEl = document.getElementById('featured-extra-slot');
  if (leadEl && lead) {
    leadEl.innerHTML = createEditorialCardHtml(lead, 'featured-lead-card', true);
  }
  if (sideEl) {
    sideEl.innerHTML = [side1, side2].filter(Boolean).map(p => createEditorialCardHtml(p, 'featured-side-card', true)).join('');
  }
  if (extraEl) {
    extraEl.innerHTML = FEATURED_EXTRA_PROJECTS.map(p => createEditorialCardHtml(p, 'featured-extra-card', true)).join('');
  }
}

function getLandscapeInitialLimit() {
  const w = window.innerWidth;
  if (w <= 640) return 3;
  if (w <= 1024) return 4;
  return 6;
}

function getPortraitInitialLimit() {
  const w = window.innerWidth;
  if (w <= 640) return 4;
  if (w <= 1024) return 6;
  return 10;
}

function renderGroupedGalleries(category) {
  const filtered = category === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.categories.includes(category));

  const groups = [
    { key: 'landscape', sectionId: 'gallery-landscape', gridId: 'grid-landscape' },
    { key: 'portrait', sectionId: 'gallery-portrait', gridId: 'grid-portrait' },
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
      if (g.key === 'landscape') {
        const moreWrap = document.getElementById('landscape-more-wrap');
        if (moreWrap) moreWrap.hidden = true;
      }
      if (g.key === 'portrait') {
        const moreWrap = document.getElementById('portrait-more-wrap');
        if (moreWrap) moreWrap.hidden = true;
      }
      return;
    }

    section.hidden = false;
    // Place non-featured works first in Explore My Work, and push Featured works below
    const orderedItems = [
      ...items.filter(p => !FEATURED_PROJECT_IDS.has(p.id)),
      ...items.filter(p => FEATURED_PROJECT_IDS.has(p.id))
    ];
    let visibleItems = orderedItems;
    if (g.key === 'landscape') {
      const limit = getLandscapeInitialLimit();
      const hasMore = orderedItems.length > limit;
      visibleItems = landscapeExpanded ? orderedItems : orderedItems.slice(0, limit);
      const moreWrap = document.getElementById('landscape-more-wrap');
      const moreBtn = document.getElementById('landscape-more-btn');
      if (moreWrap && moreBtn) {
        moreWrap.hidden = !hasMore;
        moreBtn.textContent = landscapeExpanded ? 'Show less' : 'See more';
      }
    } else if (g.key === 'portrait') {
      const limit = getPortraitInitialLimit();
      const hasMore = orderedItems.length > limit;
      visibleItems = portraitExpanded ? orderedItems : orderedItems.slice(0, limit);
      const moreWrap = document.getElementById('portrait-more-wrap');
      const moreBtn = document.getElementById('portrait-more-btn');
      if (moreWrap && moreBtn) {
        moreWrap.hidden = !hasMore;
        moreBtn.textContent = portraitExpanded ? 'Show less' : 'See more';
      }
    }

    grid.innerHTML = visibleItems.map(p => createEditorialCardHtml(p)).join('');
  });

  // Hide graphic design wrapper if empty
  const designWrap = document.getElementById('gallery-square-design-wrap');
  const designSec = document.getElementById('gallery-design');
  if (designWrap && designSec) {
    designWrap.hidden = designSec.hidden;
  }
}

function initWorkFilters() {
  const filterBtns = document.querySelectorAll('.work-filter-btn');
  const landscapeMoreBtn = document.getElementById('landscape-more-btn');
  const moreBtn = document.getElementById('portrait-more-btn');

  if (landscapeMoreBtn) {
    landscapeMoreBtn.addEventListener('click', () => {
      landscapeExpanded = !landscapeExpanded;
      renderGroupedGalleries(activeCategory);
    });
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      portraitExpanded = !portraitExpanded;
      renderGroupedGalleries(activeCategory);
    });
  }

  let lastViewportWidth = window.innerWidth;
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nextWidth = window.innerWidth;
      if (nextWidth === lastViewportWidth) return;
      lastViewportWidth = nextWidth;
      if (!landscapeExpanded || !portraitExpanded) renderGroupedGalleries(activeCategory);
    }, 180);
  });

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category || 'all';
      activeCategory = cat;
      landscapeExpanded = false;
      portraitExpanded = false;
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
    destroyLocalizationPlayer();

    if (typeof window.SyncLocalizationPlayer === 'function' && window.LOCALIZATION_CONFIG) {
      stage.innerHTML = `<div id="sync-localization-mount"></div>`;
      const mountEl = document.getElementById('sync-localization-mount');
      if (mountEl) {
        activeLocalizationPlayer = new window.SyncLocalizationPlayer(mountEl, window.LOCALIZATION_CONFIG);
      }
      return;
    }

    const lang = project.languages[langIdx] || project.languages[0];
    let innerMedia = '';
    if (lang.embedType === 'video' || (lang.src && lang.src.endsWith('.mp4'))) {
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
  } else if (project.mediaType === 'documents' && project.documents?.length) {
    const activeDoc = project.documents[langIdx] || project.documents[0];
    stage.innerHTML = `
      <div class="doc-switcher" role="tablist" aria-label="Brand design documents">
        ${project.documents.map((doc, idx) => `
          <button type="button" role="tab" aria-selected="${idx === langIdx ? 'true' : 'false'}"
            class="doc-btn ${idx === langIdx ? 'active' : ''}"
            onclick="switchProjectLanguage('${project.id}', ${idx})">
            ${doc.title}
          </button>
        `).join('')}
      </div>
      <div class="detail-media-box detail-media-landscape">
        <iframe src="${activeDoc.embedUrl}" title="${activeDoc.title}" allow="autoplay; fullscreen" allowfullscreen></iframe>
      </div>
    `;
  }
}

function switchProjectLanguage(projectId, langIdx) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (project) {
    renderModalMedia(project, langIdx);
    observeDetailMediaEmbeds();
  }
}

function openWorkProject(projectId, showDetails = false) {
  pauseShowreelIfPlaying();
  destroyLocalizationPlayer();

  const project = PROJECTS_DATA.find(p => p.id === projectId);
  const modal = document.getElementById('work-project-modal');
  const content = document.getElementById('work-detail-content');
  if (!project || !modal || !content) return;

  const howItWasMade = project.howMade
    || (project.breakdown && [project.breakdown.manual, project.breakdown.ai].filter(Boolean).join(' '))
    || project.approach
    || '';

  const detailsMarkup = showDetails ? `
    <div class="detail-sections-grid">
      ${project.overview ? `
        <section class="detail-block">
          <h3>What This Work Is</h3>
          <p>${project.overview}</p>
        </section>` : ''}
      ${howItWasMade ? `
        <section class="detail-block">
          <h3>How It Was Made</h3>
          <p>${howItWasMade}</p>
        </section>` : ''}
    </div>

    ${(project.tools?.length || project.deliverables?.length) ? `
      <div class="detail-bottom-split">
        ${project.tools?.length ? `
          <section class="detail-block">
            <h3>Tools Used</h3>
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
      </div>` : ''}
  ` : '';

  content.innerHTML = `
    <div class="detail-header">
      <div class="detail-subline">${project.primaryCategory} &middot; ${project.playerFormat || project.format}</div>
      <h2 class="detail-title" id="work-modal-title">${project.title}</h2>
      <div class="detail-header-actions">
        <button type="button" class="detail-fs-btn" onclick="fullscreenDetailStage()">Fullscreen View</button>
      </div>
    </div>

    <div class="detail-media-wrap" id="detail-media-stage"></div>
    ${detailsMarkup}
  `;

  renderModalMedia(project, 0);
  observeDetailMediaEmbeds();
  modal.hidden = false;
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(fitDetailMediaEmbeds);
}

function closeWorkProject() {
  destroyDetailMediaObserver();
  destroyLocalizationPlayer();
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

let detailMediaObserver = null;

function destroyDetailMediaObserver() {
  if (detailMediaObserver) {
    detailMediaObserver.disconnect();
    detailMediaObserver = null;
  }
}

function fitDetailMediaEmbeds() {
  const stage = document.getElementById('detail-media-stage');
  if (!stage) return;
  stage.querySelectorAll('.detail-media-box').forEach(box => {
    const iframe = box.querySelector('iframe');
    if (!iframe || (iframe.src && iframe.src.includes('instagram.com'))) return;
    const boxW = box.clientWidth;
    const boxH = box.clientHeight;
    if (!boxW || !boxH) return;

    const isPortrait = box.classList.contains('detail-media-portrait');
    const minLogicalW = isPortrait ? 405 : 640;

    if (boxW < minLogicalW) {
      const scale = boxW / minLogicalW;
      iframe.style.right = 'auto';
      iframe.style.bottom = 'auto';
      iframe.style.maxWidth = 'none';
      iframe.style.maxHeight = 'none';
      iframe.style.width = `${minLogicalW}px`;
      iframe.style.height = `${(boxH / scale).toFixed(2)}px`;
      iframe.style.transformOrigin = '0 0';
      iframe.style.transform = `scale(${scale})`;
    } else {
      iframe.style.right = '';
      iframe.style.bottom = '';
      iframe.style.maxWidth = '';
      iframe.style.maxHeight = '';
      iframe.style.width = '';
      iframe.style.height = '';
      iframe.style.transformOrigin = '';
      iframe.style.transform = '';
    }
  });
}

function observeDetailMediaEmbeds() {
  destroyDetailMediaObserver();
  const stage = document.getElementById('detail-media-stage');
  if (!stage) return;
  const boxes = stage.querySelectorAll('.detail-media-box');
  if (!boxes.length) return;
  if (typeof ResizeObserver === 'function') {
    detailMediaObserver = new ResizeObserver(() => fitDetailMediaEmbeds());
    boxes.forEach(box => detailMediaObserver.observe(box));
  }
  fitDetailMediaEmbeds();
}

function fullscreenDetailStage() {
  const stage = document.getElementById('detail-media-stage');
  if (!stage) return;
  const target = stage.querySelector('#sync-player') || stage.querySelector('.detail-media-box') || stage;
  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    if (target.requestFullscreen) target.requestFullscreen();
    else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
}

document.addEventListener('fullscreenchange', fitDetailMediaEmbeds);
document.addEventListener('webkitfullscreenchange', fitDetailMediaEmbeds);
window.addEventListener('resize', () => {
  const modal = document.getElementById('work-project-modal');
  if (modal && !modal.hidden) fitDetailMediaEmbeds();
});

// -- LIGHTBOX --
function openLightbox(items, startIdx = 0) {
  const lb = document.getElementById('work-lightbox');
  if (!lb || !items?.length) return;
  currentGalleryList = items;
  currentLightboxIdx = startIdx;
  updateLightboxView();
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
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
  const img = document.getElementById('lightbox-img');
  if (img) img.removeAttribute('src');
  if (lb) lb.hidden = true;
  const modal = document.getElementById('work-project-modal');
  if (!modal || modal.hidden) {
    document.body.style.overflow = '';
  }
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

  const targetProject = new URLSearchParams(window.location.search).get('project');
  if (targetProject && PROJECTS_DATA.some(p => p.id === targetProject)) {
    openWorkProject(targetProject, window.location.hash === '#work-featured');
  }
});
