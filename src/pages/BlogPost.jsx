import { Link, Navigate, useParams } from 'react-router-dom';
import { BLOG_POSTS, BLOG_SOURCE } from '../data/blogPosts';
import { formatBlogDate, getPostBySlug } from '../utils/blog';
import OnAirBadge from '../components/ui/OnAirBadge';
import ContentShare from '../components/ui/ContentShare';
import NewsPageShell from '../components/layout/NewsPageShell';
import BlogPageSidebar from '../components/sections/BlogPageSidebar';
import { getSiteUrl } from '../utils/share';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(BLOG_POSTS, slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const prevPost = BLOG_POSTS[currentIndex + 1];
  const nextPost = BLOG_POSTS[currentIndex - 1];

  return (
    <NewsPageShell
      className="news-page--blog news-page--blog-post"
      asideLabel="Related reading and media"
      main={
        <>
          <section className="blog-page__hero blog-page__hero--article" aria-label="Article">
            <div className="blog-page__hero-inner">
              <div className="blog-page__hero-row">
                <p className="blog-page__breadcrumb">
                  <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / Article
                </p>
                <OnAirBadge label="Column" />
              </div>
              <h1 className="blog-page__article-title">{post.title}</h1>
              <p className="blog-page__meta">
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                <span aria-hidden="true"> · </span>
                <a href={BLOG_SOURCE} target="_blank" rel="noopener noreferrer">
                  WordPress archive
                </a>
              </p>
            </div>
          </section>

          <article className="blog-page__article" aria-label={post.title}>
            {post.image && (
              <div className="blog-page__article-hero">
                <img src={post.image} alt={post.imageAlt || ''} loading="eager" />
              </div>
            )}

            <div className="blog-page__article-inner">
              <div
                className="blog-article__content"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              <footer className="blog-page__article-footer">
                <ContentShare
                  title={post.title}
                  url={getSiteUrl(`/blog/${post.slug}`)}
                  variant="stacked"
                  className="blog-article__share"
                />
                <p>
                  Originally published on{' '}
                  <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer">
                    WordPress
                  </a>
                  . Full archive at{' '}
                  <a href={BLOG_SOURCE} target="_blank" rel="noopener noreferrer">
                    manoranjana2019.wordpress.com
                  </a>
                  .
                </p>
              </footer>
            </div>
          </article>

          {(prevPost || nextPost) && (
            <nav className="blog-page__nav" aria-label="Article navigation">
              <h2 className="blog-page__nav-title">Continue Reading</h2>
              <div className="blog-page__nav-grid">
                {prevPost ? (
                  <Link to={`/blog/${prevPost.slug}`} className="blog-page__nav-link">
                    <span className="blog-page__nav-label">Previous</span>
                    <span className="blog-page__nav-heading">{prevPost.title}</span>
                  </Link>
                ) : (
                  <span className="blog-page__nav-link blog-page__nav-link--empty" aria-hidden="true" />
                )}
                {nextPost ? (
                  <Link
                    to={`/blog/${nextPost.slug}`}
                    className="blog-page__nav-link blog-page__nav-link--next"
                  >
                    <span className="blog-page__nav-label">Next</span>
                    <span className="blog-page__nav-heading">{nextPost.title}</span>
                  </Link>
                ) : (
                  <span className="blog-page__nav-link blog-page__nav-link--empty" aria-hidden="true" />
                )}
              </div>
            </nav>
          )}
        </>
      }
      aside={<BlogPageSidebar excludeSlug={slug} />}
    />
  );
}
