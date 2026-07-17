export const ROLES = [
  {
    id: 'thought-leader',
    path: '/thought-leader',
    channel: '01',
    title: 'The Thought Leader',
    shortTitle: 'Thought Leader',
    description: 'Commentary and analysis on governance, foreign policy, and civilisational discourse.',
    icon: '◉',
  },
  {
    id: 'media-powerhouse',
    path: '/media-powerhouse',
    channel: '02',
    title: 'The Media Powerhouse',
    shortTitle: 'Media Powerhouse',
    description: 'Three decades across print, broadcast, and digital — from North East Television to Eurasia Review.',
    icon: '▶',
  },
  {
    id: 'policy-advisor',
    path: '/policy-advisor',
    channel: '03',
    title: 'Public Policy Commentary',
    shortTitle: 'Policy Commentary',
    description: 'Analysis on trade, tariffs, economic reforms, and foreign policy in columns and public forums.',
    icon: '◈',
  },
  {
    id: 'political-consultant',
    path: '/political-commentary',
    channel: '04',
    title: 'Political Commentary',
    shortTitle: 'Political Commentary',
    description: 'Election analysis, governance commentary, and editorial opinion on Indian politics.',
    icon: '◎',
  },
  {
    id: 'the-core-personal',
    path: '/the-core-personal',
    channel: '05',
    title: 'Beyond the Column',
    shortTitle: 'Beyond the Column',
    description: 'Education, early journalism, and the values behind a life in media and public commentary.',
    icon: '♥',
    accent: true,
  },
];

export const TICKER_MAX_CHARS = 72;

/** Demo headlines for the top marquee — titles truncated to TICKER_MAX_CHARS */
export const TICKER_NEWS = [
  {
    title: "IIT Kharagpur's MS in Indian Knowledge Systems: A Civilisational Upgrade, Not Nostalgia",
    tag: 'Education',
    url: 'https://www.linkedin.com/posts/manoranjana-sinh-30870a12_iitkharagpur-ai-indianknowledgesystems-activity-7416476128489570305-2QcF',
    external: true,
  },
  {
    title: 'When the Sanctum Is Violated, the State Must Not Whisper',
    tag: 'Governance',
    url: 'https://www.linkedin.com/posts/manoranjana-sinh-30870a12_telangana-hyderabad-templeprotection-activity-7416450866150440960-XIdj',
    external: true,
  },
  {
    title: "India's Reserves: A Quiet Shift Worth Discussing",
    tag: 'Policy',
    url: 'https://www.linkedin.com/posts/manoranjana-sinh-30870a12_rbi-indiaeconomy-finmin-activity-7416131972961452032-tqLL',
    external: true,
  },
  {
    title: 'How Pakistan Took Operation Sindoor to Washington',
    tag: 'Geopolitics',
    url: 'https://www.linkedin.com/posts/manoranjana-sinh-30870a12_how-pakistan-took-operation-sindoor-to-washington-activity-7414669181519945728-SubP',
    external: true,
  },
  {
    title: 'Venezuela, Trump and the BRICS Test',
    tag: 'Strategy',
    url: 'https://www.linkedin.com/posts/manoranjana-sinh-30870a12_guwahati-assamtribune-guwahati-activity-7414591528209289216-ASkX',
    external: true,
  },
  {
    title: 'FM Radio in Northeast India and the Rise of Manoranjana Gupta',
    tag: 'Media',
    url: '/blog/fm-radio-in-northeast-india-and-rise-of-manoranjana-gupta',
    external: false,
  },
  {
    title: 'The Last Word with Manoranjana — Latest on YouTube',
    tag: 'Video',
    url: '/videos',
    external: false,
  },
];

export const TICKER_ITEMS = [
  'The Media Queen of India',
  'Journalist · Columnist · Media Commentator',
  'Eurasia Review Columnist',
  'The Last Word with Manoranjana',
  '30+ Years in Broadcast & Print Media',
  'North East Television · Frontier TV',
];

export const NAV_LINKS = [
  { label: 'Latest', href: '/#featured' },
  { label: 'About', href: '/about' },
  { label: 'Opinion', href: '/#channels' },
  { label: 'Blog', href: '/blog' },
  { label: 'Videos', href: '/videos' },
  { label: 'Connect', href: '#contact' },
];
