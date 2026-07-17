import { YOUTUBE_CHANNEL, getChannelVideosUrl } from '../../data/youtube';
import { YOUTUBE_VIDEOS } from '../../data/youtubeVideos';
import { formatVideoDate, formatViewCount } from '../../utils/youtube';
import { formatCount } from '../../utils/instagram';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SocialChannelCard from '../ui/SocialChannelCard';
import SidebarSearch from '../ui/SidebarSearch';
import SidebarFilter from '../ui/SidebarFilter';

export default function VideosPageSidebar({
  query,
  onQueryChange,
  topVideos,
  resultCount,
  categories = [],
  selectedCategories = [],
  onToggleCategory = null,
  onToggleAllCategories = null,
  totalCount,
  allLabel = 'All Videos',
}) {
  return (
    <div className="videos-sidebar-rail">
      <SidebarSearch
        id="videos-search"
        label="Search videos"
        eyebrow="Find episodes"
        title="Search Videos"
        desc={
          query.trim()
            ? `${resultCount} video${resultCount === 1 ? '' : 's'} found for your search.`
            : 'Filter the channel library by title or topic.'
        }
        placeholder="Search by title or keyword…"
        query={query}
        onQueryChange={onQueryChange}
        resultsId="videos-results"
        accent="warm"
      />

      {typeof onToggleCategory === 'function' && (
        <SidebarFilter
          eyebrow="Browse by topic"
          title="Categories"
          desc="Narrow the library by subject."
          categories={categories}
          selected={selectedCategories}
          onToggle={onToggleCategory}
          onToggleAll={onToggleAllCategories}
          allLabel={allLabel}
          totalCount={totalCount}
          accent="warm"
        />
      )}

      <section className="videos-sidebar-panel" aria-label="Most viewed videos">
        <header className="videos-sidebar-panel__header">
          <span className="videos-sidebar-panel__eyebrow">Audience favourites</span>
          <h2 className="videos-sidebar-panel__title">Most Viewed</h2>
          <p className="videos-sidebar-panel__desc">Top 5 episodes by view count.</p>
        </header>

        <ol className="videos-sidebar-list">
          {topVideos.map((video, i) => (
            <AnimateOnScroll key={video.id} variant="up" delay={60 + i * 50} as="li">
              <a
                href={video.watchUrl}
                className="videos-sidebar-list__item"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={video.title}
              >
                <span className="videos-sidebar-list__rank" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="videos-sidebar-list__media">
                  <ImageWithFallback src={video.thumbnail} alt="" fallbackLabel={video.title} />
                  <span className="videos-sidebar-list__play" aria-hidden="true">▶</span>
                </div>
                <div className="videos-sidebar-list__body">
                  <span className="videos-sidebar-list__tag">Episode</span>
                  <h3>{video.title}</h3>
                  <p className="videos-sidebar-list__meta">
                    {video.views > 0 && <span>{formatViewCount(video.views)}</span>}
                    {video.views > 0 && video.published && <span aria-hidden="true"> · </span>}
                    {video.published && (
                      <time dateTime={video.published}>{formatVideoDate(video.published)}</time>
                    )}
                  </p>
                </div>
              </a>
            </AnimateOnScroll>
          ))}
        </ol>
      </section>

      <SocialChannelCard
        platform="youtube"
        title={YOUTUBE_CHANNEL.series}
        handle={YOUTUBE_CHANNEL.handle}
        url={getChannelVideosUrl()}
        stats={[
          { value: YOUTUBE_VIDEOS.length.toLocaleString('en-IN'), label: 'Episodes' },
          {
            value: formatCount(YOUTUBE_VIDEOS.reduce((sum, video) => sum + (video.views || 0), 0)),
            label: 'Total Views',
          },
        ]}
        ctaLabel="Watch on YouTube"
      />
    </div>
  );
}
