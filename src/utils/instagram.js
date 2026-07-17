export function formatInstagramDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatCount(count) {
  if (!count) return '';
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return count.toLocaleString('en-IN');
}

export function instagramTypeLabel(type, carouselCount = 0) {
  if (type === 'video') return 'Video';
  if (type === 'carousel') return carouselCount > 1 ? `Album · ${carouselCount}` : 'Album';
  return 'Photo';
}

export function getPostEngagement(post) {
  return (post.likes || 0) + (post.comments || 0);
}

export function getTopInstagramPosts(posts, count = 5) {
  return [...posts]
    .sort((a, b) => getPostEngagement(b) - getPostEngagement(a))
    .slice(0, count);
}

export function formatEngagement(post) {
  const likes = post.likes || 0;
  const comments = post.comments || 0;
  if (likes > 0 && comments > 0) {
    return `${formatCount(likes)} likes · ${formatCount(comments)} comments`;
  }
  if (likes > 0) return `${formatCount(likes)} likes`;
  if (comments > 0) return `${formatCount(comments)} comments`;
  return '';
}
