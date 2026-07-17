import { Link, useLocation } from 'react-router-dom';
import { ROLES } from '../../data/site';

export default function ChannelGuide({ currentId }) {
  const location = useLocation();

  return (
    <nav className="channel-guide" aria-label="Browse channels">
      <div className="channel-guide__inner">
        <span className="channel-guide__label">EPG</span>
        {ROLES.map((role) => {
          const active = currentId === role.id || location.pathname === role.path;
          return (
            <Link
              key={role.id}
              to={role.path}
              className={`channel-guide__tab${active ? ' active' : ''}`}
            >
              <span className="channel-guide__num">{role.channel}</span>
              {role.shortTitle}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
