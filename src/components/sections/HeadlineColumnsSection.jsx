import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/blogPosts';
import { getIndiaImageAlt } from '../../data/indiaImages';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';

const ArrowHead = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
    <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const COLUMN_TITLES = [
  'Media & Broadcasting',
  'Northeast India',
  'Public Policy',
  'Journalism & Print',
];

const ITEMS_PER_COLUMN = 4;

/** Fill a column to ITEMS_PER_COLUMN, cycling the pool when posts are few. */
function pickColumn(pool, start) {
  return Array.from({ length: ITEMS_PER_COLUMN }, (_, i) => pool[(start + i) % pool.length]);
}

export default function HeadlineColumnsSection({ count = 6 }) {
  const pool = BLOG_POSTS.slice(0, count);
  if (pool.length === 0) return null;

  const columns = COLUMN_TITLES.map((title, i) => ({
    title,
    posts: pickColumn(pool, i),
  }));

  return (
    <section className="headline-cols" aria-label="More reading">
      <div className="headline-cols__grid">
        {columns.map((col, ci) => (
          <AnimateOnScroll key={col.title} variant="up" delay={ci * 70}>
            <div className="headline-cols__col">
              <Link to="/blog" className="headline-cols__cat">
                <span>{col.title}</span>
                <ArrowHead />
              </Link>
              <ul className="headline-cols__list">
                {col.posts.map((post, i) => (
                  <li key={`${post.slug}-${i}`}>
                    <Link to={`/blog/${post.slug}`} className="headline-cols__item">
                      <div className="headline-cols__media">
                        <ImageWithFallback
                          src={post.image}
                          alt={post.imageAlt || getIndiaImageAlt(post.image)}
                          fallbackLabel={post.title}
                        />
                      </div>
                      <h3 className="headline-cols__title">{post.title}</h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}
