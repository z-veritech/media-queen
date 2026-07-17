import { Link } from 'react-router-dom';
import { ROLES } from '../../data/site';
import { PanelTitle } from '../ui/StoryCard';
import AnimateOnScroll from '../ui/AnimateOnScroll';

export default function RolesSection({ sidebar = false }) {
  if (sidebar) {
    return (
      <div className="ndtv-sidebar-block">
        <PanelTitle href="/thought-leader">Opinion</PanelTitle>
        <ul className="ndtv-sidebar-list">
          {ROLES.map((role, i) => (
            <AnimateOnScroll key={role.id} variant="up" delay={i * 40}>
              <li>
                <Link to={role.path} className="ndtv-sidebar-list__item">
                  <span className="ndtv-sidebar-list__tag">{role.shortTitle}</span>
                  <span className="ndtv-sidebar-list__title">{role.title}</span>
                  <span className="ndtv-sidebar-list__desc">{role.description}</span>
                </Link>
              </li>
            </AnimateOnScroll>
          ))}
        </ul>
        <div className="ndtv-block__footer">
          <Link to="/thought-leader" className="btn btn--primary btn--sm">Explore All Sections</Link>
        </div>
      </div>
    );
  }

  return (
    <section className="ndtv-block broadcast-section" id="channels">
      <PanelTitle>Opinion &amp; Expertise</PanelTitle>
      <div className="ndtv-opinion-grid">
        {ROLES.map((role, i) => (
          <AnimateOnScroll key={role.id} variant="up" delay={i * 50}>
            <Link to={role.path} className={`ndtv-opinion-card${role.accent ? ' ndtv-opinion-card--accent' : ''}`}>
              <span className="ndtv-opinion-card__tag">CH {role.channel}</span>
              <h3>{role.title}</h3>
              <p>{role.description}</p>
              <span className="ndtv-opinion-card__link">Read more →</span>
            </Link>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}
