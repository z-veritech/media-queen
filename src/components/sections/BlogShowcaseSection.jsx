import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/blogPosts';
import { formatBlogDate } from '../../utils/blog';
import { getIndiaImageAlt } from '../../data/indiaImages';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';

const ArrowHead = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function BlogColumn({ title, posts, delay = 0 }) {
  if (posts.length === 0) return null;
  const [lead, ...rest] = posts;

  return (
    <AnimateOnScroll variant="up" delay={delay}>
      <div className="blog-cols__col">
        <Link to="/blog" className="blog-cols__cat">
          <span>{title}</span>
          <ArrowHead />
        </Link>

        <div className="blog-cols__row">
          <Link to={`/blog/${lead.slug}`} className="blog-cols__lead">
            <div className="blog-cols__lead-media">
              <ImageWithFallback
                src={lead.image}
                alt={lead.imageAlt || getIndiaImageAlt(lead.image)}
                fallbackLabel={lead.title}
              />
            </div>
            <h3 className="blog-cols__lead-title">{lead.title}</h3>
            <time className="blog-cols__date" dateTime={lead.date}>
              {formatBlogDate(lead.date)}
            </time>
          </Link>

          {rest.length > 0 && (
            <ul className="blog-cols__list">
              {rest.map((post, i) => (
                <li key={`${post.slug}-${i}`}>
                  <Link to={`/blog/${post.slug}`} className="blog-cols__item">
                    <div className="blog-cols__item-body">
                      <h4 className="blog-cols__item-title">{post.title}</h4>
                      <time className="blog-cols__date" dateTime={post.date}>
                        {formatBlogDate(post.date)}
                      </time>
                    </div>
                    <div className="blog-cols__item-media">
                      <ImageWithFallback
                        src={post.image}
                        alt={post.imageAlt || getIndiaImageAlt(post.image)}
                        fallbackLabel={post.title}
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AnimateOnScroll>
  );
}

const ITEMS_PER_COLUMN = 4;

/** Fill a column to ITEMS_PER_COLUMN, cycling through the pool if posts are few. */
function buildColumn(pool, startIndex) {
  if (pool.length === 0) return [];
  return Array.from({ length: ITEMS_PER_COLUMN }, (_, i) => pool[(startIndex + i) % pool.length]);
}

export default function BlogShowcaseSection({ count = 6 }) {
  const pool = BLOG_POSTS.slice(0, count);
  if (pool.length === 0) return null;

  const columns = [
    { title: 'Media & Journalism', posts: buildColumn(pool, 0) },
    { title: 'Northeast India', posts: buildColumn(pool, Math.floor(pool.length / 2)) },
  ];

  return (
    <section className="blog-showcase" aria-label="From the blog">
      <div className="blog-showcase__inner">
        <div className="blog-cols">
          {columns.map((col, i) => (
            <BlogColumn key={col.title} title={col.title} posts={col.posts} delay={80 + i * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
