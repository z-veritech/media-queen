import { FEATURED_POSTS } from '../../data/featuredPosts';
import StoryCard, { PanelTitle } from '../ui/StoryCard';
import AnimateOnScroll from '../ui/AnimateOnScroll';

export default function FeaturedSection() {
  const [lead, ...rest] = FEATURED_POSTS;

  return (
    <div className="ndtv-block">
      <PanelTitle>Featured Headlines</PanelTitle>
      <div className="ndtv-featured-grid">
        <AnimateOnScroll variant="up" className="ndtv-featured-grid__lead">
          <StoryCard
            variant="lead"
            title={lead.title}
            excerpt={lead.excerpt}
            tag={lead.tag}
            date={lead.date}
            image={lead.image}
            imageAlt={lead.imageAlt}
            href={lead.url}
            external
          />
        </AnimateOnScroll>

        <div className="ndtv-featured-grid__stack">
          {rest.map((post, i) => (
            <AnimateOnScroll key={post.url} variant="up" delay={i * 60}>
              <StoryCard
                variant="medium"
                title={post.title}
                excerpt={post.excerpt}
                tag={post.tag}
                date={post.date}
                image={post.image}
                imageAlt={post.imageAlt}
                href={post.url}
                external
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
