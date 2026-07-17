import { useState, useEffect, useCallback, useRef } from 'react';
import { FEATURED_POSTS } from '../../data/featuredPosts';
import StoryCard from '../ui/StoryCard';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';

const SLIDE_INTERVAL_MS = 5000;
const FADE_MS = 600;

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const HERO_SLIDES = FEATURED_POSTS.slice(0, 5);

function HeroRailItem({ post, active, onSelect }) {
  return (
    <button
      type="button"
      className={`hero-rail-item${active ? ' is-active' : ''}`}
      onClick={onSelect}
      aria-current={active ? 'true' : undefined}
    >
      <span className="hero-rail-item__indicator" aria-hidden="true" />
      <div className="hero-rail-item__media">
        <ImageWithFallback src={post.image} alt={post.imageAlt || ''} fallbackLabel={post.title} />
      </div>
      <div className="hero-rail-item__body">
        <span className="story-card__tag">{post.tag}</span>
        <h3 className="hero-rail-item__title">{post.title}</h3>
        {post.excerpt && <p className="hero-rail-item__excerpt">{post.excerpt}</p>}
        {post.date && (
          <time className="story-card__date" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
        )}
      </div>
    </button>
  );
}

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [fade, setFade] = useState('in');
  const timerRef = useRef(null);
  const fadeTimerRef = useRef(null);

  const goToSlide = useCallback((index) => {
    setFade('out');
    if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);

    fadeTimerRef.current = window.setTimeout(() => {
      setActive(index);
      setFade('in');
    }, FADE_MS);
  }, []);

  const advance = useCallback(() => {
    setActive((current) => {
      goToSlide((current + 1) % HERO_SLIDES.length);
      return current;
    });
  }, [goToSlide]);

  const startTimer = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(advance, SLIDE_INTERVAL_MS);
  }, [advance]);

  const handleSelect = (index) => {
    goToSlide(index);
    startTimer();
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
    };
  }, [startTimer]);

  const post = HERO_SLIDES[active];

  return (
    <section className="home-hero home-hero--stacked" id="featured" aria-label="Top stories">
      <AnimateOnScroll variant="up" className={`home-hero__lead home-hero__lead--${fade}`}>
        <div className="home-hero__lead-frame">
          <StoryCard
            variant="hero"
            title={post.title}
            excerpt={post.excerpt}
            tag={post.tag}
            date={post.date}
            image={post.image}
            imageAlt={post.imageAlt}
            href={post.url}
            external={post.external}
          />

          <div className="home-hero__slide-indicator" aria-hidden="true">
            <svg className="home-hero__slide-indicator__ring" viewBox="0 0 52 52" width="52" height="52">
              <circle className="home-hero__slide-indicator__track" cx="26" cy="26" r="22" />
              <circle
                key={active}
                className="home-hero__slide-indicator__progress"
                cx="26"
                cy="26"
                r="22"
                style={{ animationDuration: `${SLIDE_INTERVAL_MS}ms` }}
              />
            </svg>
            <span className="home-hero__slide-indicator__label">
              {String(active + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
      </AnimateOnScroll>

      <aside className="home-hero__rail-list" aria-label="Latest headlines">
        <div className="home-hero__rail-header">
          <span className="home-hero__rail-label">Latest</span>
          <span className="home-hero__rail-count">
            {String(active + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
          </span>
        </div>

        <ul className="home-hero__rail-items">
          {HERO_SLIDES.map((slide, i) => (
            <li key={slide.url}>
              <HeroRailItem
                post={slide}
                active={i === active}
                onSelect={() => handleSelect(i)}
              />
            </li>
          ))}
        </ul>

        <div className="home-hero__rail-progress" aria-hidden="true">
          <span
            key={active}
            className="home-hero__rail-progress-bar"
            style={{ animationDuration: `${SLIDE_INTERVAL_MS}ms` }}
          />
        </div>
      </aside>
    </section>
  );
}
