import { Link } from 'react-router-dom';
import StoryCard, { PanelTitle } from '../ui/StoryCard';
import ImageWithFallback from '../ui/ImageWithFallback';
import SocialLinks from '../ui/SocialLinks';
import { YOUTUBE_VIDEOS } from '../../data/youtubeVideos';
import { getChannelVideosUrl } from '../../data/youtube';
import { INSTAGRAM_POSTS } from '../../data/instagramPosts';
import { getInstagramProfileUrl } from '../../data/instagram';
import { BLOG_POSTS } from '../../data/blogPosts';
import { formatBlogDate } from '../../utils/blog';

const grownClass = (grow) => `ndtv-sidebar-block${grow ? ' ndtv-panel--grow' : ''}`;

/** Latest videos — thumbnail rows linking to YouTube. */
export function VideosPanel({ count = 4, grow = false }) {
  const videos = YOUTUBE_VIDEOS.slice(0, count);
  if (videos.length === 0) return null;

  return (
    <div className={grownClass(grow)}>
      <PanelTitle href="/videos" linkLabel="All Videos">The Last Word</PanelTitle>
      <ul className="ndtv-top__list">
        {videos.map((video) => (
          <li key={video.id}>
            <StoryCard
              variant="side"
              title={video.title}
              tag="Video"
              image={video.thumbnail}
              imageAlt=""
              href={video.watchUrl}
              external
            />
          </li>
        ))}
      </ul>
      <div className="ndtv-block__footer">
        <a href={getChannelVideosUrl()} className="btn btn--outline btn--sm" target="_blank" rel="noopener noreferrer">
          YouTube Channel
        </a>
      </div>
    </div>
  );
}

/** Instagram thumbnails — dense 3-up grid linking to posts. */
export function InstagramPanel({ count = 6, grow = false }) {
  const posts = INSTAGRAM_POSTS.slice(0, count);
  if (posts.length === 0) return null;

  return (
    <div className={grownClass(grow)}>
      <PanelTitle href="/instagram" linkLabel="View Feed">Instagram</PanelTitle>
      <ul className="ndtv-insta-grid">
        {posts.map((post) => (
          <li key={post.id}>
            <a
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ndtv-insta-grid__item"
              aria-label={post.title}
            >
              <ImageWithFallback src={post.image} alt="" fallbackLabel={post.title} />
              {post.type === 'video' && <span className="ndtv-insta-grid__badge" aria-hidden="true">▶</span>}
            </a>
          </li>
        ))}
      </ul>
      <div className="ndtv-block__footer">
        <a href={getInstagramProfileUrl()} className="btn btn--outline btn--sm" target="_blank" rel="noopener noreferrer">
          @manoranjanagupta
        </a>
      </div>
    </div>
  );
}

/** Book feature — Ink, Saffron & Freedom. */
export function BookPanel({ grow = false }) {
  return (
    <div className={grownClass(grow)}>
      <PanelTitle>Publication</PanelTitle>
      <Link to="/the-core-personal" className="ndtv-book">
        <div className="ndtv-book__media">
          <ImageWithFallback
            src="/images/cp-mentorship.jpg"
            alt=""
            fallbackLabel="Ink Saffron & Freedom"
          />
        </div>
        <div className="ndtv-book__body">
          <span className="story-card__tag">Co-Author</span>
          <h3>Ink, Saffron &amp; Freedom: The Last Word</h3>
          <p>
            Extending three decades of commentary from screen to page — journalism, the Emergency,
            and the story of a free press in Bharat.
          </p>
          <span className="ndtv-book__link">Beyond the Column →</span>
        </div>
      </Link>
    </div>
  );
}

/** Formal pull-quote / mission panel. */
export function QuotePanel({ grow = false }) {
  return (
    <div className={grownClass(grow)}>
      <PanelTitle>On the Record</PanelTitle>
      <div className="ndtv-quote">
        <blockquote>
          &ldquo;Bridging public understanding with informed commentary — one story, one column at
          a time.&rdquo;
        </blockquote>
        <p className="ndtv-quote__attrib">— Manoranjana Gupta</p>
        <p className="ndtv-quote__note">
          Delegate, Global Economic Forum G20 Initiative Summit, House of Parliament, London —
          August 2023.
        </p>
      </div>
    </div>
  );
}

/** Blog rows for interior sidebars. */
export function BlogSidePanel({ count = 4, grow = false }) {
  const posts = BLOG_POSTS.slice(0, count);
  if (posts.length === 0) return null;

  return (
    <div className={grownClass(grow)}>
      <PanelTitle href="/blog" linkLabel="All Articles">From the Blog</PanelTitle>
      <ul className="ndtv-blog-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`} className="ndtv-blog-row">
              <div className="ndtv-blog-row__media">
                <ImageWithFallback src={post.image} alt={post.imageAlt || ''} fallbackLabel={post.title} />
              </div>
              <div className="ndtv-blog-row__body">
                <span className="story-card__tag">Blog</span>
                <h3>{post.title}</h3>
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Compact connect panel — social icons + contact CTA. */
export function ConnectPanel({ grow = false }) {
  return (
    <div className={grownClass(grow)}>
      <PanelTitle>Connect</PanelTitle>
      <div className="ndtv-connect-panel">
        <p>Follow official channels or write directly for columns, commentary, and speaking engagements.</p>
        <SocialLinks variant="icons" />
        <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn--primary btn--sm">
          Write to Me
        </Link>
      </div>
    </div>
  );
}
