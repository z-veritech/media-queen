import { useEffect, useId, useRef, useState } from 'react';
import {
  YOUTUBE_CHANNEL,
  getChannelPlaylistEmbedUrl,
  getChannelVideosUrl,
} from '../../data/youtube';
import useDraggableModal from '../../hooks/useDraggableModal';

const DISMISS_KEY = 'mg-home-youtube-dismissed';

export default function YouTubeAutoplayModal() {
  const titleId = useId();
  const panelRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [shouldPlay, setShouldPlay] = useState(false);

  const { position, isDragging, isReady, dragHandleProps } = useDraggableModal(panelRef, {
    enabled: !isDismissed,
    minimized: isMinimized,
  });

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY) === '1') {
      setIsDismissed(true);
      return;
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      setShouldPlay(true);
    }
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, '1');
    setIsDismissed(true);
  };

  if (isDismissed) {
    return null;
  }

  const channelVideosUrl = getChannelVideosUrl();
  const embedUrl = shouldPlay
    ? getChannelPlaylistEmbedUrl(undefined, { autoplay: true, mute: isMuted })
    : null;

  return (
    <aside
      ref={panelRef}
      className={[
        'youtube-modal',
        isMinimized ? 'youtube-modal--minimized' : '',
        isDragging ? 'youtube-modal--dragging' : '',
        !isReady ? 'youtube-modal--loading' : '',
      ].filter(Boolean).join(' ')}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      aria-labelledby={titleId}
    >
      <div className="youtube-modal__panel">
        <header
          className="youtube-modal__header"
          {...dragHandleProps}
          title="Drag to move"
        >
          <div className="youtube-modal__heading">
            <span className="youtube-modal__live" aria-hidden="true">▶</span>
            <div>
              <p id={titleId} className="youtube-modal__series">{YOUTUBE_CHANNEL.series}</p>
              <p className="youtube-modal__channel">{YOUTUBE_CHANNEL.name}</p>
            </div>
          </div>
          <div className="youtube-modal__controls">
            <button
              type="button"
              className="youtube-modal__control"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setIsMinimized((v) => !v)}
              aria-label={isMinimized ? 'Expand video player' : 'Minimize video player'}
              aria-expanded={!isMinimized}
            >
              {isMinimized ? '▢' : '—'}
            </button>
            <button
              type="button"
              className="youtube-modal__control"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={handleDismiss}
              aria-label="Close video player"
            >
              ×
            </button>
          </div>
        </header>

        {!isMinimized && (
          <div className="youtube-modal__body">
            <div className="youtube-modal__player">
              {embedUrl ? (
                <iframe
                  key={isMuted ? 'muted' : 'unmuted'}
                  src={embedUrl}
                  title={`${YOUTUBE_CHANNEL.name} — channel videos`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <a
                  href={channelVideosUrl}
                  className="youtube-modal__fallback"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch on YouTube
                </a>
              )}
            </div>

            <div className="youtube-modal__footer">
              <p className="youtube-modal__title">
                Latest from @{YOUTUBE_CHANNEL.handle} — only videos from this channel.
              </p>
              <div className="youtube-modal__actions">
                {isMuted && shouldPlay && (
                  <button
                    type="button"
                    className="btn btn--outline btn--sm youtube-modal__unmute"
                    onClick={() => setIsMuted(false)}
                  >
                    Unmute
                  </button>
                )}
                <a
                  href={channelVideosUrl}
                  className="btn btn--primary btn--sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  All Videos
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
