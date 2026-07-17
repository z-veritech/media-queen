import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** NDTV-style story card variants */
export default function StoryCard({
  variant = 'row',
  title,
  excerpt,
  tag,
  date,
  image,
  imageAlt,
  href,
  external = false,
}) {
  const className = `story-card story-card--${variant}`;
  const content = (
    <>
      {image && (
        <div className="story-card__media">
          <ImageWithFallback src={image} alt={imageAlt || ''} fallbackLabel={title} />
        </div>
      )}
      <div className="story-card__body">
        {tag && <span className="story-card__tag">{tag}</span>}
        <h3 className="story-card__title">{title}</h3>
        {excerpt && !['side', 'row'].includes(variant) && (
          <p className="story-card__excerpt">{excerpt}</p>
        )}
        {date && <time className="story-card__date" dateTime={date}>{formatDate(date)}</time>}
      </div>
    </>
  );

  if (!href) {
    return <article className={className}>{content}</article>;
  }

  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <Link to={href} className={className}>{content}</Link>;
}

export function PanelTitle({ children, href, linkLabel }) {
  return (
    <div className="ndtv-panel-title">
      <h2>{children}</h2>
      {href && (
        <Link to={href} className="ndtv-panel-title__more">
          {linkLabel || 'View All'}
        </Link>
      )}
    </div>
  );
}
