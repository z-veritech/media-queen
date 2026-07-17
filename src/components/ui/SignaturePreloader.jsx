import { useEffect, useState } from 'react';

/**
 * Full-screen intro preloader that "writes" Manoranjana Gupta's signature via a
 * left-to-right ink reveal, then fades away. Plays on every page load and
 * respects prefers-reduced-motion.
 */
export default function SignaturePreloader() {
  const [render, setRender] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!render) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.classList.add('sig-preloader-lock');

    const holdMs = reduce ? 500 : 2600;
    const exitTimer = setTimeout(() => setExiting(true), holdMs);
    const doneTimer = setTimeout(() => setRender(false), holdMs + 700);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.body.classList.remove('sig-preloader-lock');
    };
  }, [render]);

  if (!render) return null;

  return (
    <div
      className={`sig-preloader${exiting ? ' sig-preloader--exit' : ''}`}
      role="status"
      aria-label="Loading"
    >
      <div className="sig-preloader__inner">
        <div className="sig-preloader__mark">
          <img
            src="/signature.png"
            alt="Manoranjana Gupta signature"
            className="sig-preloader__img"
            width="543"
            height="206"
            draggable="false"
          />
          <span className="sig-preloader__pen" aria-hidden="true" />
        </div>
        <span className="sig-preloader__rule" aria-hidden="true" />
        <span className="sig-preloader__caption">The Media Queen of India</span>
      </div>
    </div>
  );
}
