import { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { YOUTUBE_CHANNEL, getYouTubeEmbedUrl } from '../../data/youtube';
import { formatVideoDate, formatViewCount } from '../../utils/youtube';

export default function VideoPlayerModal({ video, onClose }) {
  const titleId = useId();

  useEffect(() => {
    if (!video) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  const embedUrl = getYouTubeEmbedUrl(video.id, { autoplay: true, mute: false });

  return createPortal(
    <div className="video-player-modal" role="presentation" onClick={onClose}>
      <div
        className="video-player-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="video-player-modal__header">
          <div className="video-player-modal__brand">
            <span className="video-player-modal__live" aria-hidden="true">▶</span>
            <div>
              <p className="video-player-modal__series">{YOUTUBE_CHANNEL.series}</p>
              <p className="video-player-modal__channel">{YOUTUBE_CHANNEL.name}</p>
            </div>
          </div>
          <button
            type="button"
            className="video-player-modal__close"
            onClick={onClose}
            aria-label="Close video"
          >
            ×
          </button>
        </header>

        <div className="video-player-modal__player">
          <iframe
            src={embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <footer className="video-player-modal__footer">
          <div className="video-player-modal__meta">
            <h2 id={titleId} className="video-player-modal__title">{video.title}</h2>
            <p className="video-player-modal__details">
              {formatVideoDate(video.published)}
              {video.views > 0 && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span>{formatViewCount(video.views)}</span>
                </>
              )}
            </p>
          </div>
          <div className="video-player-modal__actions">
            <a
              href={video.watchUrl}
              className="btn btn--primary btn--sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on YouTube
            </a>
            <button type="button" className="btn btn--outline btn--sm" onClick={onClose}>
              Close
            </button>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
