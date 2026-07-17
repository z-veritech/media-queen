import SocialIcon from './SocialIcon';

export default function SocialChannelCard({
  platform,
  title,
  handle,
  url,
  stats = [],
  ctaLabel = 'Visit Channel',
}) {
  return (
    <a
      href={url}
      className={`social-channel-card social-channel-card--${platform}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="social-channel-card__icon-wrap" aria-hidden="true">
        <SocialIcon platform={platform} />
      </div>

      <div className="social-channel-card__body">
        <span className="social-channel-card__eyebrow">
          {platform === 'youtube' ? 'YouTube Channel' : 'Instagram Profile'}
        </span>
        <h3 className="social-channel-card__title">{title}</h3>
        <p className="social-channel-card__handle">@{handle}</p>

        {stats.length > 0 && (
          <div className="social-channel-card__stats">
            {stats.map((stat) => (
              <div key={stat.label} className="social-channel-card__stat">
                <span className="social-channel-card__stat-num">{stat.value}</span>
                <span className="social-channel-card__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <span className="social-channel-card__cta">{ctaLabel}</span>
    </a>
  );
}
