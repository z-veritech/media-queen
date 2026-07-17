import { useInView } from '../../hooks/useInView';

export default function AnimateOnScroll({
  children,
  className = '',
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
}) {
  const [ref, isVisible] = useInView({ once: true });

  return (
    <Tag
      ref={ref}
      className={`animate animate--${variant}${isVisible ? ' is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
