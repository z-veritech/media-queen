// Shared video-category logic. YouTube data is auto-generated without
// categories, so a video's topic is derived from its title/description at
// runtime. Both the homepage showcase and the videos page use these defs so
// tabs, filters, and on-card badges stay in sync.

export const VIDEO_CATEGORY_DEFS = [
  {
    id: 'podcast',
    label: 'Podcasts',
    keywords: ['podcast', 'chakrapani', 'rama goyal', 'devdas apte', 'kedarnath', 'mahasabha'],
  },
  {
    id: 'ai',
    label: 'AI & Tech',
    test: (text) => /\ba\.?i\b|artificial intelligence/.test(text),
  },
  {
    id: 'politics',
    label: 'Politics & Policy',
    keywords: [
      'preamble', 'constitution', 'secular', 'socialist', 'emergency', 'nehru', 'mamdani',
      'election', 'hindu', 'nation', 'संविधान', 'समाजवाद', 'धर्मनिरपेक्ष', 'राष्ट्रवाद',
      'राजनीति', 'नेहरू', 'सनातन', 'कट्टरपंथ', 'धर्म', 'प्रस्तावना',
    ],
  },
];

// Priority order for assigning a single badge label to a video.
const BADGE_PRIORITY = ['podcast', 'ai', 'politics'];

export function videoText(video) {
  return `${video?.title || ''} ${video?.description || ''}`.toLowerCase();
}

export function matchesVideoCategory(video, category) {
  if (!category || category.id === 'all') return true;
  const text = videoText(video);
  if (category.test) return category.test(text);
  return category.keywords.some((k) => text.includes(k));
}

/** Returns the best single category label for a video, or a sensible default. */
export function getVideoCategoryLabel(video, fallback = 'Commentary') {
  for (const id of BADGE_PRIORITY) {
    const def = VIDEO_CATEGORY_DEFS.find((c) => c.id === id);
    if (def && matchesVideoCategory(video, def)) return def.label;
  }
  return fallback;
}
