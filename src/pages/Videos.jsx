import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { YOUTUBE_CHANNEL, getChannelVideosUrl } from '../data/youtube';
import { YOUTUBE_VIDEOS, YOUTUBE_VIDEOS_FETCHED_AT } from '../data/youtubeVideos';
import VideoCard from '../components/ui/VideoCard';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import OnAirBadge from '../components/ui/OnAirBadge';
import NewsPageShell from '../components/layout/NewsPageShell';
import VideosPageSidebar from '../components/sections/VideosPageSidebar';
import { PanelTitle } from '../components/ui/StoryCard';
import { filterYouTubeVideos, getMostViewedVideos } from '../utils/youtube';
import { VIDEO_CATEGORY_DEFS, matchesVideoCategory } from '../utils/videoCategories';

export default function Videos() {
  const [query, setQuery] = useState('');
  const resultsRef = useRef(null);
  const channelUrl = getChannelVideosUrl();
  const fetchedLabel = YOUTUBE_VIDEOS_FETCHED_AT
    ? new Date(YOUTUBE_VIDEOS_FETCHED_AT).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;

  const categories = useMemo(
    () =>
      VIDEO_CATEGORY_DEFS.map((cat) => ({
        id: cat.id,
        label: cat.label,
        count: YOUTUBE_VIDEOS.filter((video) => matchesVideoCategory(video, cat)).length,
      })).filter((cat) => cat.count > 0),
    [],
  );

  const [selected, setSelected] = useState(() => categories.map((c) => c.id));

  const allSelected = selected.length === categories.length;

  const toggleCategory = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  const toggleAll = () =>
    setSelected((prev) => (prev.length === categories.length ? [] : categories.map((c) => c.id)));

  const filteredVideos = useMemo(() => {
    const selectedDefs = VIDEO_CATEGORY_DEFS.filter((c) => selected.includes(c.id));
    const byCategory = allSelected
      ? YOUTUBE_VIDEOS
      : YOUTUBE_VIDEOS.filter((video) => selectedDefs.some((c) => matchesVideoCategory(video, c)));
    return filterYouTubeVideos(byCategory, query);
  }, [query, selected, allSelected]);

  const mostViewed = useMemo(
    () => getMostViewedVideos(YOUTUBE_VIDEOS, 5),
    [],
  );

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;
  const isFiltering = isSearching || !allSelected;

  useEffect(() => {
    if (!isSearching || !resultsRef.current) return;
    resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [trimmedQuery, filteredVideos.length, isSearching]);

  return (
    <NewsPageShell
      className="news-page--videos"
      asideLabel="Search and top episodes"
      main={
        <>
          <section className="ndtv-panel ndtv-page-head" aria-label={YOUTUBE_CHANNEL.series}>
            <div className="ndtv-page-head__body">
              <p className="page-hero-broadcast__breadcrumb">
                <Link to="/">Home</Link> / Videos
              </p>
              <OnAirBadge label="Broadcast" />
              <h1>{YOUTUBE_CHANNEL.series}</h1>
              <p className="ndtv-page-head__subtitle">
                Video commentary from{' '}
                <a href={YOUTUBE_CHANNEL.url} target="_blank" rel="noopener noreferrer">
                  @{YOUTUBE_CHANNEL.handle}
                </a>{' '}
                — interviews, analysis, and The Last Word on national affairs.
              </p>
              <p className="ndtv-page-head__meta">
                {YOUTUBE_VIDEOS.length} episodes from {YOUTUBE_CHANNEL.name}
                {fetchedLabel && ` · Updated ${fetchedLabel}`} ·{' '}
                <a href={channelUrl} target="_blank" rel="noopener noreferrer">Full library on YouTube</a>
              </p>
            </div>
          </section>

          <section
            ref={resultsRef}
            id="videos-results"
            className="ndtv-block ndtv-panel--grow media-feed-page"
            aria-label="All videos"
            aria-live="polite"
          >
            <PanelTitle>
              {isFiltering
                ? `${filteredVideos.length} video${filteredVideos.length === 1 ? '' : 's'}`
                : 'Channel — All Videos'}
            </PanelTitle>
            {filteredVideos.length > 0 ? (
              <div className="media-feed-grid">
                {filteredVideos.map((video, i) =>
                  isFiltering ? (
                    <VideoCard key={video.id} video={video} />
                  ) : (
                    <AnimateOnScroll key={video.id} variant="up" delay={i * 40}>
                      <VideoCard video={video} />
                    </AnimateOnScroll>
                  ),
                )}
              </div>
            ) : (
              <p className="videos-feed-empty">
                No videos {trimmedQuery ? <>match <strong>&ldquo;{trimmedQuery}&rdquo;</strong></> : 'in this category'}. Try another {trimmedQuery ? 'title or keyword' : 'category'}.
              </p>
            )}
          </section>
        </>
      }
      aside={
        <VideosPageSidebar
          query={query}
          onQueryChange={setQuery}
          topVideos={mostViewed}
          resultCount={filteredVideos.length}
          categories={categories}
          selectedCategories={selected}
          onToggleCategory={toggleCategory}
          onToggleAllCategories={toggleAll}
          totalCount={YOUTUBE_VIDEOS.length}
          allLabel="All Videos"
        />
      }
    />
  );
}
