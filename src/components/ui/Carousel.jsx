import { useState, useEffect, useRef, useCallback, Children } from 'react';

function getPerView(max, width) {
  if (width < 640) return 1;
  if (width < 1024) return Math.min(max, 2);
  return max;
}

export default function Carousel({ children, perView = 3, label = 'Content carousel' }) {
  const slides = Children.toArray(children);
  const viewportRef = useRef(null);
  const touchRef = useRef({ startX: 0, deltaX: 0 });
  const [current, setCurrent] = useState(0);
  const [pv, setPv] = useState(perView);
  const [slideWidth, setSlideWidth] = useState(0);
  const gap = 1;

  const maxIndex = Math.max(0, slides.length - pv);
  const isStatic = maxIndex === 0;

  const updateLayout = useCallback(() => {
    const width = window.innerWidth;
    const newPv = getPerView(perView, width);
    setPv(newPv);
    if (viewportRef.current) {
      const vw = viewportRef.current.offsetWidth;
      setSlideWidth(Math.max(0, (vw - gap * (newPv - 1)) / newPv));
    }
  }, [perView]);

  useEffect(() => {
    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [updateLayout]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => updateLayout());
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateLayout]);

  useEffect(() => {
    setCurrent((c) => Math.min(c, maxIndex));
  }, [maxIndex]);

  const goTo = (i) => setCurrent(Math.max(0, Math.min(i, maxIndex)));

  const onTouchStart = (e) => {
    touchRef.current.startX = e.touches[0].clientX;
    touchRef.current.deltaX = 0;
  };

  const onTouchMove = (e) => {
    touchRef.current.deltaX = e.touches[0].clientX - touchRef.current.startX;
  };

  const onTouchEnd = () => {
    const { deltaX } = touchRef.current;
    if (Math.abs(deltaX) < 48) return;
    if (deltaX < 0) goTo(current + 1);
    else goTo(current - 1);
  };

  return (
    <div className={`carousel${isStatic ? ' is-static' : ''}`} aria-label={label}>
      <div className="carousel__toolbar">
        <div className="carousel__dots" role="tablist">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`carousel__dot${i === current ? ' active' : ''}`}
              role="tab"
              aria-label={`Go to slide ${i + 1}`}
              aria-selected={i === current}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className="carousel__nav">
          <button type="button" className="carousel__btn" aria-label="Previous" disabled={current === 0} onClick={() => goTo(current - 1)}>
            ‹
          </button>
          <button type="button" className="carousel__btn" aria-label="Next" disabled={current >= maxIndex} onClick={() => goTo(current + 1)}>
            ›
          </button>
        </div>
      </div>
      <div
        className="carousel__viewport"
        ref={viewportRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="carousel__track"
          style={{ transform: `translateX(-${current * (slideWidth + gap)}px)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="carousel__slide" style={{ width: slideWidth > 0 ? slideWidth : undefined }}>
              {slide}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
