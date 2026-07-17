import { Link } from 'react-router-dom';
import { ABOUT_PAGE } from '../data/aboutPage';
import Portrait from '../components/ui/Portrait';
import OnAirBadge from '../components/ui/OnAirBadge';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import NewsPageShell from '../components/layout/NewsPageShell';
import { PanelTitle } from '../components/ui/StoryCard';

function AboutHero() {
  return (
    <section className="about-hero ndtv-panel" aria-label="About Manoranjana Gupta">
      <div className="about-hero__grid">
        <div className="about-hero__aside">
          <figure className="about-hero__photo">
            <Portrait variant="studio" priority sizes="(max-width: 768px) 84vw, 320px" />
          </figure>
          <div className="about-hero__sign" aria-hidden="true">
            <img src="/signature.png" alt="" className="about-hero__sign-img" />
          </div>
        </div>
        <div className="about-hero__body">
          <p className="page-hero-broadcast__breadcrumb">
            <Link to="/">Home</Link> / About
          </p>
          <OnAirBadge label="Biography" />
          <h1>{ABOUT_PAGE.name}</h1>
          <p className="about-hero__title">{ABOUT_PAGE.title}</p>
          <p className="about-hero__tagline">{ABOUT_PAGE.tagline}</p>
          <div className="about-hero__story">
            {ABOUT_PAGE.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="about-hero__story-p">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
      <ul className="about-stats" aria-label="Career highlights">
        {ABOUT_PAGE.stats.map((stat) => (
          <li key={stat.label} className="about-stats__item">
            <span className="about-stats__value">{stat.value}</span>
            <span className="about-stats__label">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AboutChapter({ title, children, variant = 'default' }) {
  return (
    <AnimateOnScroll variant="up">
      <section className={`about-chapter about-chapter--${variant}`}>
        <h2 className="about-chapter__title">{title}</h2>
        <div className="about-chapter__body">{children}</div>
      </section>
    </AnimateOnScroll>
  );
}

function RoleCards() {
  return (
    <div className="about-roles">
      {ABOUT_PAGE.currentRoles.items.map((item) => (
        <article key={item.org} className="about-role-card">
          <span className="about-role-card__org">{item.org}</span>
          <h3>{item.role}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

function ExperienceTimeline() {
  return (
    <ol className="about-timeline">
      {ABOUT_PAGE.experience.map((item) => (
        <li key={`${item.role}-${item.org}`} className="about-timeline__item">
          <div className="about-timeline__marker" aria-hidden="true" />
          <div className="about-timeline__content">
            <h3>{item.role}</h3>
            <p className="about-timeline__org">{item.org}</p>
            <p className="about-timeline__region">{item.region}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function MediaLaunches() {
  const { print, television, radio } = ABOUT_PAGE.mediaLaunches;
  return (
    <div className="about-media-grid">
      <div className="about-media-col">
        <h3>Print</h3>
        <ul>{print.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="about-media-col">
        <h3>Television</h3>
        <ul>{television.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="about-media-col">
        <h3>Radio</h3>
        <ul>{radio.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  );
}

function AboutContact() {
  return (
    <section className="about-contact about-contact--fullwidth" aria-label="Contact" id="contact">
      <div className="about-contact__band" aria-hidden="true">
        <span className="about-contact__band-warm" />
        <span className="about-contact__band-neutral" />
        <span className="about-contact__band-cool" />
      </div>
      <div className="about-contact__inner">
        <div className="about-contact__copy">
          <span className="about-contact__eyebrow">Get in touch</span>
          <h2 className="about-contact__title">Contact</h2>
          <p className="about-contact__address">{ABOUT_PAGE.contact.address}</p>
          <a
            href={`tel:${ABOUT_PAGE.contact.phone.replace(/\s/g, '')}`}
            className="about-contact__phone"
          >
            {ABOUT_PAGE.contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <NewsPageShell
      className="news-page--about"
      main={
        <>
          <AboutHero />

          <div className="ndtv-block about-page__content">
            <AboutChapter title="Overview">
              {ABOUT_PAGE.intro.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </AboutChapter>

            <AboutChapter title={ABOUT_PAGE.currentRoles.title} variant="accent">
              <RoleCards />
            </AboutChapter>

            <AboutChapter title={ABOUT_PAGE.governmentAlignment.title}>
              <p>{ABOUT_PAGE.governmentAlignment.body}</p>
              <blockquote className="about-pullquote">{ABOUT_PAGE.governmentAlignment.highlight}</blockquote>
            </AboutChapter>

            <AboutChapter title={ABOUT_PAGE.mediaPioneer.title}>
              {ABOUT_PAGE.mediaPioneer.paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </AboutChapter>

            <AboutChapter title={ABOUT_PAGE.northeastPolicy.title} variant="sage">
              {ABOUT_PAGE.northeastPolicy.paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </AboutChapter>

            <AboutChapter title={ABOUT_PAGE.corporatePhilosophy.title}>
              {ABOUT_PAGE.corporatePhilosophy.paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </AboutChapter>

            <AboutChapter title={ABOUT_PAGE.distinction.title} variant="accent">
              <blockquote className="about-pullquote about-pullquote--large">{ABOUT_PAGE.distinction.body}</blockquote>
            </AboutChapter>

            <AboutChapter title={ABOUT_PAGE.origins.title}>
              <p>{ABOUT_PAGE.origins.body}</p>
            </AboutChapter>
          </div>

          <section className="ndtv-block">
            <PanelTitle>Experience</PanelTitle>
            <ExperienceTimeline />
          </section>

          <section className="ndtv-block">
            <PanelTitle>Media Launches</PanelTitle>
            <MediaLaunches />
          </section>

          <section className="ndtv-block">
            <PanelTitle>Affiliations</PanelTitle>
            <p className="about-affiliations__intro">
              Professional memberships and industry affiliations across journalism, broadcasting, and international
              media.
            </p>
            <ul className="about-affiliations">
              {ABOUT_PAGE.affiliations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </>
      }
      full={<AboutContact />}
    />
  );
}
