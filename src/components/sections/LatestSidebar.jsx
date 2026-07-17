import { FEATURED_POSTS } from '../../data/featuredPosts';
import { BLOG_POSTS } from '../../data/blogPosts';
import { TICKER_ITEMS } from '../../data/site';
import StoryCard, { PanelTitle } from '../ui/StoryCard';

export default function LatestSidebar() {
  const alsoRead = [
    ...FEATURED_POSTS.slice(4),
    ...BLOG_POSTS.slice(0, 3).map((post) => ({
      title: post.title,
      tag: 'Blog',
      image: post.image,
      imageAlt: post.imageAlt,
      url: `/blog/${post.slug}`,
      external: false,
    })),
  ].slice(0, 5);

  return (
    <div className="ndtv-sidebar-block">
      <PanelTitle href="/blog" linkLabel="All Articles">Also Read</PanelTitle>
      {alsoRead.length > 0 && (
        <ul className="ndtv-top__list">
          {alsoRead.map((post) => (
            <li key={post.url}>
              <StoryCard
                variant="side"
                title={post.title}
                tag={post.tag}
                image={post.image}
                imageAlt={post.imageAlt}
                href={post.url}
                external={post.external}
              />
            </li>
          ))}
        </ul>
      )}
      <div className="ndtv-sidebar-facts">
        <p className="ndtv-sidebar-facts__label">On the record</p>
        <ul className="ndtv-sidebar-facts__list">
          {TICKER_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
