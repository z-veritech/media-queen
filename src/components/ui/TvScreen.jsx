export default function TvScreen({
  children,
  channel,
  signal = 'HD',
  className = '',
  scanlines = true,
  animated = false,
  variant = 'default',
}) {
  const isMedia = variant === 'media' || variant === 'portrait';
  const showOrbs = !isMedia && variant !== 'hero';

  return (
    <div className={`tv-screen tv-screen--${variant}${animated ? ' tv-screen--animated' : ''} ${className}`.trim()}>
      <div className="tv-screen__bezel">
        <div className={`tv-screen__inner${scanlines ? ' scanlines' : ''}`}>
          {showOrbs && (
            <div className="broadcast-orbs" aria-hidden="true">
              <div className="broadcast-orb broadcast-orb--saffron" />
              <div className="broadcast-orb broadcast-orb--green" />
              <div className="broadcast-orb broadcast-orb--gold" />
            </div>
          )}
          {channel && <span className="tv-screen__corner tv-screen__corner--tl">CH {channel}</span>}
          <span className="tv-screen__corner tv-screen__corner--tr">{signal}</span>
          <div className="tv-screen__content">{children}</div>
        </div>
      </div>
    </div>
  );
}
