// Shared blog-category logic. Blog posts are imported from WordPress without
// structured categories, so a post's topic is derived from its title/excerpt/
// content keywords at runtime. The blog page uses these defs for the sidebar
// filter, and cards use them for the single on-card badge.

export const BLOG_CATEGORY_DEFS = [
  { id: 'radio', label: 'Radio & FM', keywords: ['radio', 'fm', 'akashvani', 'all india radio', 'ooo la la'] },
  { id: 'television', label: 'Television', keywords: ['television', 'netv', 'broadcast', ' tv', 'channel', 'frontier'] },
  { id: 'print', label: 'Media & Print', keywords: ['print', 'newspaper', 'press', 'journalism', 'media', 'express', 'tribune'] },
  { id: 'northeast', label: 'Northeast India', keywords: ['north east', 'northeast', 'north-east', 'assam', 'guwahati'] },
];

// Priority order for assigning a single badge label to a post.
const BADGE_PRIORITY = ['radio', 'television', 'print', 'northeast'];

export function postText(post) {
  return `${post?.title || ''} ${post?.excerpt || ''} ${post?.content || ''}`.toLowerCase();
}

export function matchesBlogCategory(post, category) {
  if (!category || category.id === 'all') return true;
  const text = postText(post);
  return category.keywords.some((k) => text.includes(k));
}

/** Returns the best single category label for a post, or a sensible default. */
export function getBlogCategoryLabel(post, fallback = 'Column') {
  for (const id of BADGE_PRIORITY) {
    const def = BLOG_CATEGORY_DEFS.find((c) => c.id === id);
    if (def && matchesBlogCategory(post, def)) return def.label;
  }
  return fallback;
}
