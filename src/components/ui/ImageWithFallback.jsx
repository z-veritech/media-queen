import { useState, useCallback } from 'react';

/**
 * Drop-in <img> replacement that shows a styled placeholder on error.
 * Accepts all standard <img> props plus an optional `fallbackLabel`.
 */
export default function ImageWithFallback({
  src,
  alt = '',
  fallbackLabel,
  className = '',
  style,
  ...rest
}) {
  const [failed, setFailed] = useState(false);

  const handleError = useCallback(() => {
    setFailed(true);
  }, []);

  if (failed || !src) {
    const initials = (fallbackLabel || alt || 'MG')
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join('');

    return (
      <span
        className={`img-fallback ${className}`.trim()}
        style={style}
        role="img"
        aria-label={alt || 'Image placeholder'}
        {...rest}
      >
        <span className="img-fallback__initials">{initials}</span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={handleError}
      {...rest}
    />
  );
}
