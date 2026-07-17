import ContentShare from './ContentShare';
import ImageWithFallback from './ImageWithFallback';
import { formatInstagramDate, formatCount, instagramTypeLabel } from '../../utils/instagram';

export default function InstagramCard({ post }) {
  const shareTitle = post.caption || post.title;

  return (
    <article className="media-card instagram-card">
      <a
        href={post.postUrl}
        className="media-card__media instagram-card__media"
        target="_blank"
        rel="noopener noreferrer"
      >
        <ImageWithFallback src={post.image} alt="" fallbackLabel={post.title} />
        {post.type === 'video' && (
          <span className="media-card__badge media-card__badge--video" aria-hidden="true">▶</span>
        )}
        {post.type === 'carousel' && post.carouselCount > 1 && (
          <span className="media-card__badge media-card__badge--album" aria-hidden="true">
            ◫ {post.carouselCount}
          </span>
        )}
      </a>
      <div className="media-card__body">
        <span className="media-card__tag">{instagramTypeLabel(post.type, post.carouselCount)}</span>
        <h3 className="media-card__title">
          <a href={post.postUrl} target="_blank" rel="noopener noreferrer">
            {post.title}
          </a>
        </h3>
        <p className="media-card__meta">
          <time dateTime={post.published}>{formatInstagramDate(post.published)}</time>
          {(post.likes > 0 || post.comments > 0) && (
            <>
              <span aria-hidden="true"> · </span>
              <span>
                {post.likes > 0 && `${formatCount(post.likes)} likes`}
                {post.likes > 0 && post.comments > 0 && ' · '}
                {post.comments > 0 && `${formatCount(post.comments)} comments`}
              </span>
            </>
          )}
        </p>
        {post.caption && post.caption !== post.title && (
          <p className="media-card__desc">{post.caption}</p>
        )}
        <div className="media-card__actions">
          <a
            href={post.postUrl}
            className="btn btn--primary btn--sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Instagram
          </a>
          <ContentShare title={shareTitle} url={post.postUrl} />
        </div>
      </div>
    </article>
  );
}
