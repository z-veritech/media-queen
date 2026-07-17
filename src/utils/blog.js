export function formatBlogDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getPostBySlug(posts, slug) {
  return posts.find((post) => post.slug === slug);
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function filterBlogPosts(posts, query) {
  const terms = query
    .trim()
    .toLowerCase()
    .normalize('NFC')
    .split(/\s+/)
    .filter(Boolean);

  if (terms.length === 0) return posts;

  return posts.filter((post) => {
    const haystack = [post.title, post.excerpt, stripHtml(post.content || '')]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .normalize('NFC');

    return terms.every((term) => haystack.includes(term));
  });
}
