import { useState, useEffect, useCallback } from 'react';
import { YOUTUBE_SHORTS } from '../../data/youtubeShorts';
import { getChannelShortsUrl } from '../../data/youtube';
import ImageWithFallback from '../ui/ImageWithFallback';
import VideoPlayerModal from '../ui/VideoPlayerModal';

function getPerView() {
  if (typeof window === 'undefined') return 3;
  const w = window.innerWidth;
  if (w < 480) return 1;
  if (w < 768) return 2;
  return 3;
}

export default function ShortsCarousel() {
  const [perView, setPerView] = useState(getPerView);
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onResize = () => setPerView(getPerView());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const maxIndex = Math.max(0, YOUTUBE_SHORTS.length - perView);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const next = useCallback(() => setIndex((i) => Math.min(maxIndex, i + 1)), [maxIndex]);

  if (YOUTUBE_SHORTS.length === 0) return null;

  const canScroll = YOUTUBE_SHORTS.length > perView;

  return (
    <section className="shorts-carousel" aria-label="YouTube Shorts">
      <div className="shorts-carousel__head">
        <span>Shorts</span>
        <a
          className="shorts-carousel__all"
          href={getChannelShortsUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          View all
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      <div className="shorts-carousel__viewport">
        {canScroll && (
          <button
            type="button"
            className="shorts-carousel__arrow shorts-carousel__arrow--prev"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous shorts"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        <div className="shorts-carousel__window">
          <ul
            className="shorts-carousel__track"
            style={{ '--pv': perView, '--i': index }}
          >
            {YOUTUBE_SHORTS.map((short) => (
              <li key={short.id} className="shorts-carousel__slide">
                <button
                  type="button"
                  className="shorts-carousel__card"
                  onClick={() => setActive(short)}
                  aria-label={`Play short: ${short.title}`}
                >
                  <div className="shorts-carousel__media">
                    <ImageWithFallback
                      src={short.poster || short.thumbnail}
                      alt=""
                      fallbackLabel={short.title}
                    />
                    <span className="shorts-carousel__badge" aria-hidden="true">Shorts</span>
                    <span className="shorts-carousel__play" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span className="shorts-carousel__gradient" aria-hidden="true" />
                    <h4 className="shorts-carousel__title">{short.title}</h4>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {canScroll && (
          <button
            type="button"
            className="shorts-carousel__arrow shorts-carousel__arrow--next"
            onClick={next}
            disabled={index >= maxIndex}
            aria-label="Next shorts"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>

      <VideoPlayerModal video={active} onClose={() => setActive(null)} />
    </section>
  );
}
