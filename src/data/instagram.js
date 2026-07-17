import { SOCIAL_BY_ID } from './social';

/** @see https://www.instagram.com/manoranjanagupta/ */
export const INSTAGRAM_ACCOUNT = {
  handle: 'manoranjanagupta',
  name: SOCIAL_BY_ID.instagram.handle,
  url: SOCIAL_BY_ID.instagram.url,
  label: 'Instagram',
};

export function getInstagramProfileUrl() {
  return INSTAGRAM_ACCOUNT.url;
}

export function getInstagramPostUrl(shortcode) {
  return `https://www.instagram.com/p/${shortcode}/`;
}
