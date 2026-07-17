export function formatVideoDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatViewCount(views) {
  if (!views) return '';
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1).replace(/\.0$/, '')}M views`;
  if (views >= 1_000) return `${(views / 1_000).toFixed(1).replace(/\.0$/, '')}K views`;
  return `${views.toLocaleString('en-IN')} views`;
}

export function filterYouTubeVideos(videos, query) {
  const terms = query
    .trim()
    .toLowerCase()
    .normalize('NFC')
    .split(/\s+/)
    .filter(Boolean);

  if (terms.length === 0) return videos;

  return videos.filter((video) => {
    const haystack = [video.title, video.description]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .normalize('NFC');

    return terms.every((term) => haystack.includes(term));
  });
}

export function getMostViewedVideos(videos, count = 5) {
  return [...videos]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, count);
}
