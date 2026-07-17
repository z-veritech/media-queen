import { Link } from 'react-router-dom';
import { ABOUT_PAGE, HOME_ADVISORY } from '../../data/aboutPage';
import { useInView } from '../../hooks/useInView';

export default function AdvisoryOverview() {
  const [sectionRef, sectionVisible] = useInView({ threshold: 0.08 });
  const { currentRoles, governmentAlignment } = ABOUT_PAGE;

  return (
    <section
      ref={sectionRef}
      className={`advisory-overview advisory-overview--portfolio${sectionVisible ? ' is-visible' : ''}`}
      aria-label="Advisory portfolio"
    >
      <div className="advisory-overview__inner">
        <header className="advisory-overview__masthead">
          <div className="advisory-overview__rail">
            <div className="advisory-overview__rail-meta">
              <span className="advisory-overview__kicker">{HOME_ADVISORY.eyebrow}</span>
              <span className="advisory-overview__rail-sep" aria-hidden="true" />
              <span className="advisory-overview__meta">Journalist Portfolio</span>
            </div>
            <Link to="/about" className="advisory-overview__cta">
              Full biography
            </Link>
          </div>

          <h2 className="advisory-overview__title">{HOME_ADVISORY.headline}</h2>
          <p className="advisory-overview__lead">{HOME_ADVISORY.summary}</p>
        </header>

        <div className="advisory-overview__columns">
          <section className="advisory-overview__column" aria-labelledby="advisory-roles-heading">
            <div className="advisory-overview__section-head advisory-overview__section-head--sage">
              <h3 id="advisory-roles-heading">{currentRoles.title}</h3>
            </div>

            <ol className="advisory-overview__assignments">
              {currentRoles.items.map((item, i) => (
                <li
                  key={item.org}
                  className="advisory-overview__assignment"
                  style={{ animationDelay: `${160 + i * 90}ms` }}
                >
                  <span className="advisory-overview__assignment-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="advisory-overview__assignment-body">
                    <span className="advisory-overview__role-org">{item.org}</span>
                    <h4 className="advisory-overview__role-title">{item.role}</h4>
                    <p className="advisory-overview__role-text">{item.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="advisory-overview__column" aria-labelledby="advisory-campaigns-heading">
            <div className="advisory-overview__section-head advisory-overview__section-head--warm">
              <h3 id="advisory-campaigns-heading">{governmentAlignment.title}</h3>
            </div>

            <p className="advisory-overview__campaigns-note">{HOME_ADVISORY.campaignsNote}</p>

            <div className="advisory-overview__programmes">
              <span className="advisory-overview__programmes-label">National programmes</span>
              <ul className="advisory-overview__campaign-tags" aria-label="National campaigns">
                {HOME_ADVISORY.campaigns.map((campaign, i) => (
                  <li key={campaign} style={{ animationDelay: `${280 + i * 55}ms` }}>
                    <span
                      className={`advisory-overview__campaign-tag advisory-overview__campaign-tag--${i % 2 === 0 ? 'sage' : 'warm'}`}
                    >
                      {campaign}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <figure className="advisory-overview__pullquote-wrap">
          <blockquote className="advisory-overview__pullquote">
            <span className="advisory-overview__pullquote-mark" aria-hidden="true">&ldquo;</span>
            {HOME_ADVISORY.quote}
          </blockquote>
          <figcaption className="advisory-overview__pullquote-credit">Advisory approach</figcaption>
        </figure>
      </div>
    </section>
  );
}
