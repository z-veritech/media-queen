import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/blogPosts';
import { formatBlogDate } from '../../utils/blog';
import { getBlogCategoryLabel } from '../../utils/blogCategories';
import { getIndiaImageAlt } from '../../data/indiaImages';
import { getSiteUrl } from '../../utils/share';
import ImageWithFallback from '../ui/ImageWithFallback';
import StoryCard, { PanelTitle } from '../ui/StoryCard';
import ContentShare from '../ui/ContentShare';
import AnimateOnScroll from '../ui/AnimateOnScroll';

export function BlogArchiveCard({ post, badge = 'Article' }) {
  return (
    <article className="blog-archive-card">
      <Link to={`/blog/${post.slug}`} className="blog-archive-card__main">
        <div className="blog-archive-card__media">
          <ImageWithFallback
            src={post.image}
            alt={post.imageAlt || getIndiaImageAlt(post.image)}
            fallbackLabel={post.title}
          />
          <span className="video-category-badge">{getBlogCategoryLabel(post)}</span>
        </div>
        <div className="blog-archive-card__body">
          <span className="blog-archive-card__tag">{badge}</span>
          <h2 className="blog-archive-card__title">{post.title}</h2>
          {post.excerpt && <p className="blog-archive-card__excerpt">{post.excerpt}</p>}
          <div className="blog-archive-card__meta">
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            <span className="blog-archive-card__cta">Read article →</span>
          </div>
        </div>
      </Link>
      <ContentShare
        title={post.title}
        url={getSiteUrl(`/blog/${post.slug}`)}
        className="blog-archive-card__share"
      />
    </article>
  );
}

export function BlogCard({ post, badge = 'Blog' }) {
  return (
    <article className="blog-card">
      <StoryCard
        variant="compact"
        title={post.title}
        excerpt={post.excerpt}
        tag={badge}
        date={post.date}
        image={post.image}
        imageAlt={post.imageAlt || getIndiaImageAlt(post.image)}
        href={`/blog/${post.slug}`}
      />
      <ContentShare
        title={post.title}
        url={getSiteUrl(`/blog/${post.slug}`)}
        className="blog-card__share"
      />
    </article>
  );
}

export default function BlogSection() {
  const latest = BLOG_POSTS;

  return (
    <div className="ndtv-block">
      <PanelTitle href="/blog">From the Blog</PanelTitle>
      <div className="ndtv-blog-grid">
        {latest.map((post, i) => (
          <AnimateOnScroll key={post.slug} variant="up" delay={i * 50}>
            <BlogCard post={post} />
          </AnimateOnScroll>
        ))}
      </div>
      <div className="ndtv-block__footer">
        <Link to="/blog" className="btn btn--outline btn--sm">All articles</Link>
      </div>
    </div>
  );
}
