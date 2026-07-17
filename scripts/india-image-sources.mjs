/**
 * India-only image sources — resolved via Wikimedia Commons API at download time.
 * Verified on-disk India images are preserved (not re-downloaded).
 */

/** Already India-based on disk — do not overwrite */
export const VERIFIED_INDIA_FILES = new Set([
  'tl-national-policy.jpg',
  'post-state-reforms.jpg',
  'tl-cultural-renaissance.jpg',
  'pc-voter-outreach.jpg',
  'pa-healthcare-policy.jpg',
  'tl-state-policy-reforms.jpg',
]);

/** @type {Record<string, { wiki: string; alt: string }>} */
export const INDIA_IMAGE_SOURCES = {
  'tl-national-policy.jpg': { wiki: 'Old Parliament House, New Delhi', alt: 'Parliament House, New Delhi' },
  'post-state-reforms.jpg': { wiki: 'Rashtrapati Bhavan', alt: 'Rashtrapati Bhavan, New Delhi' },
  'tl-cultural-renaissance.jpg': { wiki: 'Pancha Rathas, Mahabalipuram', alt: 'Pancha Rathas, Mahabalipuram, Tamil Nadu' },
  'tl-state-policy-reforms.jpg': { wiki: 'Flag of India', alt: 'National Flag of India' },
  'cp-vision-bharat.jpg': { wiki: 'Gateway of India, Mumbai', alt: 'Gateway of India, Mumbai' },
  'pc-voter-outreach.jpg': { wiki: 'Electronic voting in India', alt: 'Indian Electronic Voting Machine' },
  'pa-healthcare-policy.jpg': { wiki: 'All India Institute of Medical Sciences, New Delhi', alt: 'AIIMS, New Delhi' },
  'cp-integrity.jpg': { wiki: 'India Gate, New Delhi', alt: 'India Gate, New Delhi' },
  'cp-compassion.jpg': { wiki: 'Golden Temple India', alt: 'Golden Temple, Amritsar' },
  'cp-mentorship.jpg': { wiki: 'IITB Large hall in lecture hall complex.JPG', alt: 'Lecture hall, IIT Bombay' },
  'cp-personal-journey.jpg': { wiki: 'Himalayas from Dhanaulti', alt: 'Himalayas, Uttarakhand' },
  'pa-education-reform.jpg': { wiki: 'Indian Institute of Technology Kharagpur', alt: 'IIT Kharagpur' },
  'tl-digital-transformation.jpg': { wiki: 'Delhi Metro', alt: 'Delhi Metro' },
  'mp-broadcast-television.jpg': { wiki: 'View of Lok Sabha chamber in the New Parliament building, New Delhi.jpg', alt: 'Lok Sabha chamber, New Delhi' },
  'post-media-communication.jpg': { wiki: 'Glimpses of the new Parliament Building, in New Delhi (2).jpg', alt: 'Sansad Bhavan, New Delhi' },
  'tl-regional-development.jpg': { wiki: 'Howrah Bridge', alt: 'Howrah Bridge, Kolkata' },
  'tl-electoral-strategy.jpg': { wiki: 'Elections in India', alt: 'Election campaign in India' },
  'pa-economic-policy.jpg': { wiki: 'Bombay Stock Exchange, Mumbai.jpg', alt: 'Bombay Stock Exchange, Mumbai' },
  'pa-environmental-policy.jpg': { wiki: 'Kerala backwaters', alt: 'Kerala backwaters' },
  'pa-infrastructure-planning.jpg': { wiki: 'Bandra-Worli Sea Link', alt: 'Bandra-Worli Sea Link, Mumbai' },
  'pa-social-welfare.jpg': { wiki: 'Akshardham Temple, Delhi', alt: 'Akshardham Temple, New Delhi' },
  'mp-crisis-comm.jpg': { wiki: 'Red Fort', alt: 'Red Fort, New Delhi' },
  'mp-digital-social.jpg': { wiki: 'Charminar Hyderabad', alt: 'Charminar, Hyderabad' },
  'mp-media-training.jpg': { wiki: 'Taj Mahal, Agra, India', alt: 'Taj Mahal, Agra' },
  'mp-print-publishing.jpg': { wiki: 'Victoria Memorial, Kolkata', alt: 'Victoria Memorial, Kolkata' },
  'mp-storytelling.jpg': { wiki: 'Qutub Minar', alt: 'Qutub Minar, New Delhi' },
  'pc-data-campaigns.jpg': { wiki: 'Electronic voting in India', alt: 'Indian Electronic Voting Machine' },
  'pc-debate-prep.jpg': { wiki: 'Supreme Court of India', alt: 'Supreme Court of India, New Delhi' },
  'pc-coalition-building.jpg': { wiki: 'View of Lok Sabha chamber in the New Parliament building, New Delhi.jpg', alt: 'Lok Sabha chamber, New Delhi' },
  'pc-public-affairs.jpg': { wiki: 'Glimpses of the new Parliament Building, in New Delhi (2).jpg', alt: 'Sansad Bhavan, New Delhi' },
  'post-digital-governance.jpg': { wiki: 'Delhi Metro', alt: 'Delhi Metro' },
  'post-women-policy.jpg': { wiki: 'India Gate, New Delhi', alt: 'India Gate, New Delhi' },
  'tl-global-diplomacy.jpg': { wiki: 'Gateway of India, Mumbai', alt: 'Gateway of India, Mumbai' },
  'tl-government-communication.jpg': { wiki: 'Rashtrapati Bhavan', alt: 'Rashtrapati Bhavan, New Delhi' },
  'tl-institutional-strengthening.jpg': { wiki: 'Supreme Court of India', alt: 'Supreme Court of India, New Delhi' },
  'tl-international-relations.jpg': { wiki: 'Bandra-Worli Sea Link', alt: 'Bandra-Worli Sea Link, Mumbai' },
  'tl-multilateral-engagement.jpg': { wiki: 'Flag of India', alt: 'National Flag of India' },
};

/** Local copy fallbacks when Wikimedia API is unavailable — all sources are India-verified */
export const LOCAL_INDIA_COPIES = {
  'cp-compassion.jpg': 'tl-cultural-renaissance.jpg',
  'cp-mentorship.jpg': 'post-state-reforms.jpg',
  'cp-personal-journey.jpg': 'tl-cultural-renaissance.jpg',
  'pa-education-reform.jpg': 'tl-national-policy.jpg',
  'tl-digital-transformation.jpg': 'post-state-reforms.jpg',
  'mp-broadcast-television.jpg': 'tl-national-policy.jpg',
  'post-media-communication.jpg': 'post-state-reforms.jpg',
  'tl-regional-development.jpg': 'tl-cultural-renaissance.jpg',
  'tl-electoral-strategy.jpg': 'pc-voter-outreach.jpg',
  'pa-economic-policy.jpg': 'post-state-reforms.jpg',
  'pa-environmental-policy.jpg': 'tl-cultural-renaissance.jpg',
  'pa-infrastructure-planning.jpg': 'cp-vision-bharat.jpg',
  'pa-social-welfare.jpg': 'tl-cultural-renaissance.jpg',
  'mp-crisis-comm.jpg': 'post-state-reforms.jpg',
  'mp-digital-social.jpg': 'tl-cultural-renaissance.jpg',
  'mp-media-training.jpg': 'tl-cultural-renaissance.jpg',
  'mp-print-publishing.jpg': 'tl-national-policy.jpg',
  'mp-storytelling.jpg': 'cp-integrity.jpg',
  'pc-data-campaigns.jpg': 'pc-voter-outreach.jpg',
  'pc-debate-prep.jpg': 'tl-national-policy.jpg',
  'pc-coalition-building.jpg': 'tl-national-policy.jpg',
  'pc-public-affairs.jpg': 'post-state-reforms.jpg',
  'post-digital-governance.jpg': 'post-state-reforms.jpg',
  'post-women-policy.jpg': 'cp-integrity.jpg',
  'tl-global-diplomacy.jpg': 'cp-vision-bharat.jpg',
  'tl-government-communication.jpg': 'post-state-reforms.jpg',
  'tl-institutional-strengthening.jpg': 'tl-national-policy.jpg',
  'tl-international-relations.jpg': 'cp-vision-bharat.jpg',
  'tl-multilateral-engagement.jpg': 'tl-state-policy-reforms.jpg',
};

export const INDIA_IMAGE_PATHS = new Set(
  Object.keys(INDIA_IMAGE_SOURCES).map((name) => `/images/${name}`),
);

export const INDIA_IMAGE_ALTS = Object.fromEntries(
  Object.entries(INDIA_IMAGE_SOURCES).map(([name, { alt }]) => [`/images/${name}`, alt]),
);
