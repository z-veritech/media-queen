import { SOCIAL_LINKS } from '../../data/social';
import SocialIcon from '../ui/SocialIcon';

/**
 * Follow links to official channels and publishing platforms.
 * For sharing content, use ContentShare on the content itself.
 */
export default function SocialLinks({
  variant = 'cards',
  className = '',
  ids = null,
}) {
  const links = ids ? SOCIAL_LINKS.filter((l) => ids.includes(l.id)) : SOCIAL_LINKS;

  if (variant === 'icons') {
    return (
      <div className={`social-icons ${className}`.trim()} role="list" aria-label="Social media links">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            className="social-icons__link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} — ${link.handle}`}
            role="listitem"
          >
            <SocialIcon platform={link.id} />
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <ul className={`social-list ${className}`.trim()} aria-label="Social media links">
        {links.map((link) => (
          <li key={link.id}>
            <a href={link.url} className="social-list__link" target="_blank" rel="noopener noreferrer">
              <SocialIcon platform={link.id} />
              <span>
                <strong>{link.label}</strong>
                <em>{link.handle}</em>
              </span>
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={`social-grid ${className}`.trim()} role="list" aria-label="Social media and publishing links">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.url}
          className={`social-card social-card--${link.category}`}
          target="_blank"
          rel="noopener noreferrer"
          role="listitem"
        >
          <div className="social-card__head">
            <div className="social-card__icon">
              <SocialIcon platform={link.id} />
            </div>
            <div className="social-card__body">
              <span className="social-card__platform">{link.label}</span>
              <span className="social-card__handle">{link.handle}</span>
            </div>
          </div>
          <p className="social-card__desc">{link.description}</p>
          <span className="social-card__cta" aria-hidden="true">Visit →</span>
        </a>
      ))}
    </div>
  );
}
