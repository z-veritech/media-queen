import ContentShare from './ContentShare';
import ImageWithFallback from './ImageWithFallback';
import { formatVideoDate, formatViewCount } from '../../utils/youtube';
import { getVideoCategoryLabel } from '../../utils/videoCategories';

export default function VideoCard({ video }) {
  return (
    <article className="media-card video-card">
      <a
        href={video.watchUrl}
        className="media-card__media video-card__media"
        target="_blank"
        rel="noopener noreferrer"
      >
        <ImageWithFallback src={video.thumbnail} alt="" fallbackLabel={video.title} />
        <span className="media-card__badge media-card__badge--video" aria-hidden="true">▶</span>
        <span className="video-category-badge">{getVideoCategoryLabel(video)}</span>
      </a>
      <div className="media-card__body">
        <span className="media-card__tag">The Last Word</span>
        <h3 className="media-card__title">
          <a href={video.watchUrl} target="_blank" rel="noopener noreferrer">
            {video.title}
          </a>
        </h3>
        <p className="media-card__meta">
          <time dateTime={video.published}>{formatVideoDate(video.published)}</time>
          {video.views > 0 && (
            <>
              <span aria-hidden="true"> · </span>
              <span>{formatViewCount(video.views)}</span>
            </>
          )}
        </p>
        <div className="media-card__actions">
          <a
            href={video.watchUrl}
            className="video-card__watch"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View "${video.title}" on YouTube`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.5 12 3.5 12 3.5s-7.6 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.6 9.4.6 9.4.6s7.6 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
            </svg>
            <span>View on YouTube</span>
          </a>
          <ContentShare title={video.title} url={video.watchUrl} variant="dropdown" iconOnly />
        </div>
      </div>
    </article>
  );
}
