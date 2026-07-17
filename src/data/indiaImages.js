/**
 * India-only image registry — all site imagery must resolve here.
 * Sources: Wikimedia Commons / GODL. Refreshed via scripts/download-india-images.mjs
 */

export const INDIA_IMAGE_ALTS = {
  '/image.jpg': 'Portrait of Manoranjana Gupta',
  '/images/about-portrait.jpg': 'Portrait of Manoranjana Gupta',
  '/images/tl-national-policy.jpg': 'Parliament House, New Delhi',
  '/images/post-state-reforms.jpg': 'Rashtrapati Bhavan, New Delhi',
  '/images/tl-cultural-renaissance.jpg': 'Pancha Rathas, Mahabalipuram, Tamil Nadu',
  '/images/tl-state-policy-reforms.jpg': 'National Flag of India',
  '/images/cp-vision-bharat.jpg': 'Gateway of India, Mumbai',
  '/images/pc-voter-outreach.jpg': 'Indian Electronic Voting Machine',
  '/images/pa-healthcare-policy.jpg': 'AIIMS, New Delhi',
  '/images/cp-integrity.jpg': 'India Gate, New Delhi',
  '/images/cp-compassion.jpg': 'Golden Temple, Amritsar',
  '/images/cp-mentorship.jpg': 'Lecture hall, IIT Bombay',
  '/images/cp-personal-journey.jpg': 'Himalayas, Uttarakhand',
  '/images/pa-education-reform.jpg': 'IIT Kharagpur',
  '/images/tl-digital-transformation.jpg': 'Delhi Metro',
  '/images/mp-broadcast-television.jpg': 'Lok Sabha chamber, New Delhi',
  '/images/post-media-communication.jpg': 'Sansad Bhavan, New Delhi',
  '/images/tl-regional-development.jpg': 'Howrah Bridge, Kolkata',
  '/images/tl-electoral-strategy.jpg': 'Election campaign in India',
  '/images/pa-economic-policy.jpg': 'Bombay Stock Exchange, Mumbai',
  '/images/pa-environmental-policy.jpg': 'Kerala backwaters',
  '/images/pa-infrastructure-planning.jpg': 'Bandra-Worli Sea Link, Mumbai',
  '/images/pa-social-welfare.jpg': 'Akshardham Temple, New Delhi',
  '/images/mp-crisis-comm.jpg': 'Red Fort, New Delhi',
  '/images/mp-digital-social.jpg': 'Charminar, Hyderabad',
  '/images/mp-media-training.jpg': 'Taj Mahal, Agra',
  '/images/mp-print-publishing.jpg': 'Victoria Memorial, Kolkata',
  '/images/mp-storytelling.jpg': 'Qutub Minar, New Delhi',
  '/images/pc-data-campaigns.jpg': 'Indian Electronic Voting Machine',
  '/images/pc-debate-prep.jpg': 'Supreme Court of India, New Delhi',
  '/images/pc-coalition-building.jpg': 'Lok Sabha chamber, New Delhi',
  '/images/pc-public-affairs.jpg': 'Sansad Bhavan, New Delhi',
  '/images/post-digital-governance.jpg': 'Delhi Metro',
  '/images/post-women-policy.jpg': 'India Gate, New Delhi',
  '/images/tl-global-diplomacy.jpg': 'Gateway of India, Mumbai',
  '/images/tl-government-communication.jpg': 'Rashtrapati Bhavan, New Delhi',
  '/images/tl-institutional-strengthening.jpg': 'Supreme Court of India, New Delhi',
  '/images/tl-international-relations.jpg': 'Bandra-Worli Sea Link, Mumbai',
  '/images/tl-multilateral-engagement.jpg': 'National Flag of India',
};

export const INDIA_IMAGE_PATHS = new Set(Object.keys(INDIA_IMAGE_ALTS));

export function getIndiaImageAlt(path) {
  return INDIA_IMAGE_ALTS[path] || 'India';
}

export function assertIndiaImage(path, context = '') {
  if (!INDIA_IMAGE_PATHS.has(path)) {
    throw new Error(`Image must be India-only: ${path}${context ? ` (${context})` : ''}`);
  }
}
