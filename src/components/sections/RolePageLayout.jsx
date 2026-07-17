import { Link, useLocation } from 'react-router-dom';
import OnAirBadge from '../ui/OnAirBadge';
import ChannelGuide from '../layout/ChannelGuide';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import ImageWithFallback from '../ui/ImageWithFallback';
import NewsPageShell from '../layout/NewsPageShell';
import { PanelTitle } from '../ui/StoryCard';
import { ROLES } from '../../data/site';
import { getIndiaImageAlt } from '../../data/indiaImages';
import { getContactTo } from '../../utils/connect';

function ProgramCard({ tag, image, imageAlt, title, text }) {
  return (
    <article className="program-card">
      <div className="program-card__screen">
        <ImageWithFallback src={image} alt={imageAlt || ''} fallbackLabel={title} />
        <span className="program-card__tag">{tag}</span>
      </div>
      <div className="program-card__body">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

function RoleSectionPanel({ section, index }) {
  return (
    <section className="ndtv-block" aria-label={section.label}>
      <PanelTitle>{section.label}</PanelTitle>
      <div className="ndtv-role-head">
        <h2>
          <span className="accent">{section.accent}</span> {section.heading}
        </h2>
        <p>{section.description}</p>
      </div>
      <div className={`ndtv-role-grid ndtv-role-grid--${section.perView || 3}`}>
        {section.cards.map((item, i) => (
          <AnimateOnScroll key={item.title} variant="up" delay={(index + i) * 40}>
            <ProgramCard {...item} imageAlt={item.imageAlt || getIndiaImageAlt(item.image)} />
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}

export default function RolePageLayout({ roleId, data }) {
  const { pathname } = useLocation();
  const contactTo = getContactTo(pathname);

  return (
    <>
      <ChannelGuide currentId={roleId} />

      <NewsPageShell
        className="news-page--role"
        main={
          <>
            {/* Formal header panel */}
            <section className="ndtv-panel ndtv-page-head" aria-label={data.title}>
              <div className="ndtv-page-head__body">
                <p className="page-hero-broadcast__breadcrumb">
                  <Link to="/">Home</Link> / Opinion / {data.title}
                </p>
                <OnAirBadge label={`Opinion · CH ${data.channel}`} />
                <h1>{data.title}</h1>
                <p className="ndtv-page-head__subtitle">{data.subtitle}</p>
              </div>
              <div className="ndtv-page-head__intro">
                <p>{data.intro}</p>
              </div>
            </section>

            {data.sections.map((section, sIdx) => (
              <RoleSectionPanel key={section.num} section={section} index={sIdx} />
            ))}

            {data.cta && (
              <section className="ndtv-block" aria-label="Engage">
                <PanelTitle>Engage</PanelTitle>
                <div className="ndtv-cta">
                  <h3>{data.cta.title}</h3>
                  <p>{data.cta.text}</p>
                  <div className="ndtv-cta__actions">
                    <Link to={contactTo} className="btn btn--primary btn--sm">Connect</Link>
                    {data.cta.secondary && (
                      <Link to={data.cta.secondary.href} className="btn btn--outline btn--sm">
                        {data.cta.secondary.label}
                      </Link>
                    )}
                  </div>
                </div>
              </section>
            )}
          </>
        }
        full={
          <section className="ndtv-block" aria-label="More sections">
            <PanelTitle>More Sections</PanelTitle>
            <div className="ndtv-crossnav">
              {ROLES.map((role) =>
                role.id === roleId ? (
                  <span key={role.id} className="crossnav__item current">
                    <span>CH {role.channel}</span>
                    <h4>{role.shortTitle}</h4>
                  </span>
                ) : (
                  <Link key={role.id} to={role.path} className="crossnav__item">
                    <span>CH {role.channel}</span>
                    <h4>{role.shortTitle}</h4>
                  </Link>
                )
              )}
            </div>
          </section>
        }
      />
    </>
  );
}
