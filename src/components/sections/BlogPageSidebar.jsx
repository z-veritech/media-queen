import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/blogPosts';
import { INSTAGRAM_POSTS } from '../../data/instagramPosts';
import { YOUTUBE_VIDEOS } from '../../data/youtubeVideos';
import { getChannelVideosUrl } from '../../data/youtube';
import { formatBlogDate } from '../../utils/blog';
import { formatInstagramDate, instagramTypeLabel } from '../../utils/instagram';
import { formatVideoDate } from '../../utils/youtube';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SidebarSearch from '../ui/SidebarSearch';
import SidebarFilter from '../ui/SidebarFilter';

function SidebarPanel({ eyebrow, title, desc, children, footer, className = '' }) {
  return (
    <section className={`blog-sidebar-panel ${className}`.trim()}>
      <header className="blog-sidebar-panel__header">
        <span className="blog-sidebar-panel__eyebrow">{eyebrow}</span>
        <h2 className="blog-sidebar-panel__title">{title}</h2>
        {desc && <p className="blog-sidebar-panel__desc">{desc}</p>}
      </header>
      {children}
      {footer && <div className="blog-sidebar-panel__footer">{footer}</div>}
    </section>
  );
}

export default function BlogPageSidebar({
  excludeSlug = null,
  query = '',
  onQueryChange = null,
  resultCount = 0,
  categories = [],
  selectedCategories = [],
  onToggleCategory = null,
  onToggleAllCategories = null,
  totalCount,
  allLabel = 'All Articles',
} = {}) {
  const popular = BLOG_POSTS.filter((post) => post.slug !== excludeSlug).slice(0, 6);
  const instagram = INSTAGRAM_POSTS.slice(0, 3);
  const videos = YOUTUBE_VIDEOS.slice(0, 3);
  const showSearch = typeof onQueryChange === 'function';

  return (
    <div className="blog-sidebar-rail">
      {showSearch && (
        <SidebarSearch
          id="blog-search"
          label="Search articles"
          eyebrow="Find columns"
          title="Search Articles"
          desc={
            query.trim()
              ? `${resultCount} article${resultCount === 1 ? '' : 's'} found for your search.`
              : 'Filter the archive by title, topic, or keyword.'
          }
          placeholder="Search by title or keyword…"
          query={query}
          onQueryChange={onQueryChange}
          resultsId="blog-results"
          accent="saffron"
        />
      )}

      {typeof onToggleCategory === 'function' && (
        <SidebarFilter
          eyebrow="Browse by topic"
          title="Categories"
          desc="Narrow the archive by subject."
          categories={categories}
          selected={selectedCategories}
          onToggle={onToggleCategory}
          onToggleAll={onToggleAllCategories}
          allLabel={allLabel}
          totalCount={totalCount}
          accent="saffron"
        />
      )}

      <SidebarPanel
        eyebrow="Editor's pick"
        title="Popular Articles"
        desc="Most-read columns on media, radio, and Northeast India."
      >
        <ol className="blog-sidebar-list">
          {popular.map((post, i) => (
            <AnimateOnScroll key={post.slug} variant="up" delay={60 + i * 60} as="li">
              <Link to={`/blog/${post.slug}`} className="blog-sidebar-list__item">
                <span className="blog-sidebar-list__rank" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="blog-sidebar-list__media">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.imageAlt || ''}
                    fallbackLabel={post.title}
                  />
                </div>
                <div className="blog-sidebar-list__body">
                  <span className="blog-sidebar-list__tag">Article</span>
                  <h3>{post.title}</h3>
                  <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </ol>
      </SidebarPanel>

      <SidebarPanel
        className="blog-sidebar-panel--instagram"
        eyebrow="Social feed"
        title="Instagram"
        desc="Latest posts from @manoranjanagupta."
        footer={
          <Link to="/instagram" className="btn btn--outline btn--sm">
            View Feed
          </Link>
        }
      >
        <ul className="blog-sidebar-list blog-sidebar-list--media">
          {instagram.map((post, i) => (
            <AnimateOnScroll key={post.id} variant="up" delay={100 + i * 60} as="li">
              <a
                href={post.postUrl}
                className="blog-sidebar-list__item blog-sidebar-list__item--instagram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={post.title}
              >
                <div className="blog-sidebar-list__media">
                  <ImageWithFallback src={post.image} alt="" fallbackLabel={post.title} />
                  {post.type !== 'image' && (
                    <span className="blog-sidebar-list__badge" aria-hidden="true">
                      {post.type === 'video' ? '▶' : '◫'}
                    </span>
                  )}
                </div>
                <div className="blog-sidebar-list__body">
                  <span className="blog-sidebar-list__tag">
                    {instagramTypeLabel(post.type, post.carouselCount)}
                  </span>
                  <h3>{post.title}</h3>
                  <time dateTime={post.published}>{formatInstagramDate(post.published)}</time>
                </div>
              </a>
            </AnimateOnScroll>
          ))}
        </ul>
      </SidebarPanel>

      <SidebarPanel
        className="blog-sidebar-panel--youtube"
        eyebrow="Video commentary"
        title="The Last Word"
        desc="Latest episodes from the YouTube channel."
        footer={
          <a
            href={getChannelVideosUrl()}
            className="btn btn--outline btn--sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            All Videos
          </a>
        }
      >
        <ul className="blog-sidebar-list blog-sidebar-list--media">
          {videos.map((video, i) => (
            <AnimateOnScroll key={video.id} variant="up" delay={140 + i * 60} as="li">
              <a
                href={video.watchUrl}
                className="blog-sidebar-list__item blog-sidebar-list__item--video"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={video.title}
              >
                <div className="blog-sidebar-list__media">
                  <ImageWithFallback src={video.thumbnail} alt="" fallbackLabel={video.title} />
                  <span className="blog-sidebar-list__badge blog-sidebar-list__badge--play" aria-hidden="true">
                    ▶
                  </span>
                </div>
                <div className="blog-sidebar-list__body">
                  <span className="blog-sidebar-list__tag">Video</span>
                  <h3>{video.title}</h3>
                  <time dateTime={video.published}>{formatVideoDate(video.published)}</time>
                </div>
              </a>
            </AnimateOnScroll>
          ))}
        </ul>
      </SidebarPanel>
    </div>
  );
}
