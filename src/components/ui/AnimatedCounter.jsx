import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';

export default function AnimatedCounter({ target, suffix = '+', duration = 1800, className = '' }) {
  const [ref, isVisible] = useInView({ once: true, threshold: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isVisible, target, duration]);

  return (
    <span ref={ref} className={className}>
      {value}{suffix}
    </span>
  );
}
