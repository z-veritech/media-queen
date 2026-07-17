import { Link } from 'react-router-dom';
import { ABOUT_PAGE } from '../../data/aboutPage';
import AnimatedCounter from '../ui/AnimatedCounter';
import Portrait from '../ui/Portrait';
import SiteLogo from '../ui/SiteLogo';

function splitTagline(tagline) {
  const match = tagline.match(/^(.+?)\s+(of\s+.+)$/i);
  if (!match) return { main: tagline, accent: null };
  return { main: match[1].trim(), accent: match[2].trim() };
}

function parseStatValue(value) {
  const match = value.match(/^(\d+)(\+?)$/);
  if (!match) return null;
  return { target: Number(match[1]), suffix: match[2] || '' };
}

export default function ProfileBand() {
  const { main: taglineMain, accent: taglineAccent } = splitTagline(ABOUT_PAGE.tagline);
  const primaryStat = ABOUT_PAGE.stats[0];
  const parsedStat = parseStatValue(primaryStat?.value || '');

  return (
    <section className="profile-band" aria-label="Profile">
      <div className="profile-band__inner">
        <figure className="profile-band__photo">
          <Portrait priority sizes="(max-width: 639px) 72vw, 200px" />
        </figure>

        <div className="profile-band__content">
          <div className="profile-band__copy">
            <SiteLogo layout="compact" className="profile-band__logo" />
            <h2 className="profile-band__headline">
              {taglineMain}
              {taglineAccent && <> <span>{taglineAccent}</span></>}
            </h2>
            <p className="profile-band__role">{ABOUT_PAGE.title}</p>
            <p className="profile-band__dek">{ABOUT_PAGE.lead}</p>
          </div>

          <div className="profile-band__footer">
            <div className="profile-band__stat" aria-label={primaryStat?.label}>
              <span className="profile-band__stat-num">
                {parsedStat ? (
                  <AnimatedCounter target={parsedStat.target} suffix={parsedStat.suffix} />
                ) : (
                  primaryStat?.value
                )}
              </span>
              <span className="profile-band__stat-label">{primaryStat?.label}</span>
            </div>
            <div className="profile-band__actions">
              <Link to="/about" className="btn btn--primary btn--sm">Full Biography</Link>
              <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn--outline btn--sm">Connect</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
