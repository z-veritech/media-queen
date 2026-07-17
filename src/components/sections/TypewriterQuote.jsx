import { useState, useEffect } from 'react';
import { useInView } from '../../hooks/useInView';

const QUOTE_TEXT =
  'Bridging public understanding with informed commentary — one story, one column at a time.';
const CHAR_DELAY_MS = 38;

export default function TypewriterQuote() {
  const [ref, isVisible] = useInView({ threshold: 0.2 });
  const [displayed, setDisplayed] = useState('');
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (!isVisible) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(QUOTE_TEXT);
      setComplete(true);
      return undefined;
    }

    let index = 0;
    setDisplayed('');
    setComplete(false);

    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(QUOTE_TEXT.slice(0, index));
      if (index >= QUOTE_TEXT.length) {
        window.clearInterval(timer);
        setComplete(true);
      }
    }, CHAR_DELAY_MS);

    return () => window.clearInterval(timer);
  }, [isVisible]);

  return (
    <section className="typewriter-quote" ref={ref} aria-label="On the record">
      <div className="typewriter-quote__band" aria-hidden="true">
        <span className="typewriter-quote__band-warm" />
        <span className="typewriter-quote__band-neutral" />
        <span className="typewriter-quote__band-cool" />
      </div>

      <div className="typewriter-quote__inner">
        <p className="typewriter-quote__label">On the Record</p>

        <blockquote className="typewriter-quote__text">
          <span className="typewriter-quote__open" aria-hidden="true">&ldquo;</span>
          <span className="typewriter-quote__typed" aria-live="polite">
            {displayed}
            {!complete && <span className="typewriter-quote__cursor" aria-hidden="true" />}
          </span>
          {complete && <span className="typewriter-quote__close" aria-hidden="true">&rdquo;</span>}
        </blockquote>

        <div className={`typewriter-quote__meta${complete ? ' is-visible' : ''}`}>
          <p className="typewriter-quote__attrib">— Manoranjana Gupta</p>
          <img
            src="/signature.png"
            alt="Signature of Manoranjana Gupta"
            className="typewriter-quote__signature"
            width="543"
            height="206"
            loading="lazy"
          />
          <p className="typewriter-quote__note">
            Delegate, Global Economic Forum G20 Initiative Summit, House of Parliament, London
            — August 2023.
          </p>
        </div>
      </div>
    </section>
  );
}
