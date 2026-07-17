import { SHARE_TEXT } from '../data/seo';

/** Canonical site origin for on-platform share links. */
export const SITE_URL =
  import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') || 'https://mediaqueen.netlify.app';

export function getSiteUrl(path = '') {
  if (!path) return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Default body text for shares that don't carry their own title. */
export const SHARE_DEFAULT_TEXT = SHARE_TEXT;

/** Official Instagram profile — Instagram has no web share-intent URL. */
export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/manoranjanagupta/';

/**
 * Platforms that expose a URL-based share intent. WhatsApp and Facebook (Meta)
 * are ordered first as the primary channels; Instagram is handled separately in
 * the UI because it does not accept a prefilled web share URL.
 */
export const SHARE_TARGETS = [
  {
    id: 'whatsapp',
    label: 'Share on WhatsApp',
    getUrl: (url, title) => `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
  {
    id: 'facebook',
    label: 'Share on Facebook (Meta)',
    getUrl: (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    id: 'x',
    label: 'Share on X',
    getUrl: (url, title) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    id: 'linkedin',
    label: 'Share on LinkedIn',
    getUrl: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  {
    id: 'telegram',
    label: 'Share on Telegram',
    getUrl: (url, title) =>
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    id: 'email',
    label: 'Share via email',
    getUrl: (url, title) =>
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n\n${url}`)}`,
  },
];

export function getShareTargetUrl(platform, url, title) {
  const target = SHARE_TARGETS.find((t) => t.id === platform);
  return target ? target.getUrl(url, title) : url;
}

/** True when the browser exposes the native Web Share sheet (mobile / Safari). */
export function canNativeShare() {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

/**
 * Trigger the OS share sheet. On phones this is the reliable path to WhatsApp,
 * Instagram (Stories/DM) and Meta apps. Returns true when the share sheet was
 * shown (including user cancel), false when it isn't available or failed.
 */
export async function nativeShare({ title, text, url }) {
  if (!canNativeShare()) return false;
  try {
    await navigator.share({ title, text, url });
    return true;
  } catch (err) {
    if (err && err.name === 'AbortError') return true;
    return false;
  }
}
