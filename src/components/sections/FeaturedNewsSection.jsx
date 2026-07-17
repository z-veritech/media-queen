import { Link } from 'react-router-dom';
import { FEATURED_POSTS } from '../../data/featuredPosts';
import { BLOG_POSTS } from '../../data/blogPosts';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import ShortsCarousel from './ShortsCarousel';

function isExternal(url) {
  return /^https?:\/\//.test(url || '');
}

function hrefFor(item) {
  if (item.url) return item.url;
  if (item.slug) return `/blog/${item.slug}`;
  return '#';
}

function SmartLink({ item, className, children }) {
  const href = hrefFor(item);
  if (isExternal(href)) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={className} to={href}>
      {children}
    </Link>
  );
}

function SectionHead({ label, to }) {
  const Chevron = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <Link className="featured-news__head" to={to}>
      <span>{label}</span>
      {Chevron}
    </Link>
  );
}

export default function FeaturedNewsSection() {
  const cards = FEATURED_POSTS.slice(0, 3);
  const rest = [...FEATURED_POSTS.slice(3), ...BLOG_POSTS];
  const list = rest.slice(0, 6);

  return (
    <section className="featured-news" aria-label="Featured coverage">
      <AnimateOnScroll variant="up" className="featured-news__block">
        <SectionHead label="Featured" to="/blog" />
        <div className="featured-news__cards">
          {cards.map((item) => (
            <SmartLink key={item.url || item.slug} item={item} className="featured-news__card">
              <div className="featured-news__card-media">
                <ImageWithFallback src={item.image} alt={item.imageAlt || ''} fallbackLabel={item.title} />
              </div>
              {item.tag && <span className="featured-news__card-tag">{item.tag}</span>}
              <h3 className="featured-news__card-title">{item.title}</h3>
            </SmartLink>
          ))}
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll variant="up" className="featured-news__block">
        <SectionHead label="India" to="/blog" />
        <ul className="featured-news__grid">
          {list.map((item) => (
            <li key={item.url || item.slug}>
              <SmartLink item={item} className="featured-news__item">
                <div className="featured-news__item-thumb">
                  <ImageWithFallback src={item.image} alt={item.imageAlt || ''} fallbackLabel={item.title} />
                </div>
                <h4 className="featured-news__item-title">{item.title}</h4>
              </SmartLink>
            </li>
          ))}
        </ul>
      </AnimateOnScroll>

      <AnimateOnScroll variant="up" className="featured-news__block featured-news__block--shorts">
        <ShortsCarousel />
      </AnimateOnScroll>
    </section>
  );
}
