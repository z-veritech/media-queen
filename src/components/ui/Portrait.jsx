import { useState, useCallback } from 'react';

export const PORTRAIT = {
  src: '/image.jpg',
  alt: 'Portrait of Manoranjana Gupta',
  width: 818,
  height: 1024,
};

export const STUDIO_PORTRAIT = {
  src: '/images/about-portrait.jpg',
  alt: 'Manoranjana Gupta in studio',
  width: 680,
  height: 1024,
};

/** Sharp portrait display — always shown at or below native width. */
export default function Portrait({
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 260px, 280px',
  variant = 'profile',
}) {
  const asset = variant === 'studio' ? STUDIO_PORTRAIT : PORTRAIT;
  const [failed, setFailed] = useState(false);
  const handleError = useCallback(() => setFailed(true), []);

  if (failed) {
    return (
      <span
        className={`portrait-img img-fallback${className ? ` ${className}` : ''}`}
        role="img"
        aria-label={asset.alt}
        style={{ aspectRatio: '3 / 4' }}
      >
        <span className="img-fallback__initials">MG</span>
      </span>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      className={`portrait-img${className ? ` ${className}` : ''}`}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      onError={handleError}
    />
  );
}
