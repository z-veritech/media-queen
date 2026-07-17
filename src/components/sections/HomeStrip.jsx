import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROLES } from '../../data/site';
import ImageWithFallback from '../ui/ImageWithFallback';

const ROLE_IMAGES = {
  'thought-leader': '/images/role-thought-leader.jpg',
  'media-powerhouse': '/images/role-media-powerhouse.jpg',
  'policy-advisor': '/images/role-policy-commentary.jpg',
  'political-consultant': '/images/role-political-commentary.jpg',
  'the-core-personal': '/images/role-core-personal.jpg',
};

function getPerView(width) {
  if (width >= 1024) return 4;
  if (width >= 640) return 2;
  return 1;
}

export default function HomeStrip() {
  const [perView, setPerView] = useState(4);
  const [page, setPage] = useState(0);

  useLayoutEffect(() => {
    const update = () => setPerView(getPerView(window.innerWidth));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxPage = Math.max(0, ROLES.length - perView);

  // Keep the active page valid when the viewport (and perView) changes.
  useEffect(() => {
    setPage((p) => Math.min(p, maxPage));
  }, [maxPage]);

  const goTo = useCallback((next) => {
    setPage(() => Math.max(0, Math.min(next, maxPage)));
  }, [maxPage]);

  const slideWidth = 100 / perView;
  const trackStyle = { transform: `translateX(-${page * slideWidth}%)` };

  return (
    <section className="opinion-carousel" aria-label="Opinion channels">
      <header className="opinion-carousel__header">
        <div className="opinion-carousel__intro">
          <span className="opinion-carousel__eyebrow">Opinion &amp; Expertise</span>
          <h2 className="opinion-carousel__title">Voices Across the Spectrum</h2>
        </div>
      </header>

      <div className="opinion-carousel__stage">
        <button
          type="button"
          className="opinion-carousel__arrow opinion-carousel__arrow--prev"
          aria-label="Previous"
          onClick={() => goTo(page - 1)}
          disabled={page === 0}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="opinion-carousel__viewport">
          <div className="opinion-carousel__track" style={trackStyle}>
            {ROLES.map((role) => (
              <div className="opinion-carousel__slide" key={role.id}>
                <Link to={role.path} className="opinion-card">
                  <div className="opinion-card__media">
                    <ImageWithFallback
                      src={ROLE_IMAGES[role.id]}
                      alt=""
                      fallbackLabel={role.title}
                    />
                    <span className="opinion-card__channel">CH {role.channel}</span>
                  </div>
                  <div className="opinion-card__body">
                    <h3 className="opinion-card__title">{role.shortTitle}</h3>
                    <p className="opinion-card__desc">{role.description}</p>
                    <span className="opinion-card__link">
                      Read more
                      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="opinion-carousel__arrow opinion-carousel__arrow--next"
          aria-label="Next"
          onClick={() => goTo(page + 1)}
          disabled={page >= maxPage}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="opinion-carousel__dots" role="tablist" aria-label="Carousel pages">
        {Array.from({ length: maxPage + 1 }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={`opinion-carousel__dot${i === page ? ' is-active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
            aria-selected={i === page}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
