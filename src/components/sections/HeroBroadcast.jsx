import { Link } from 'react-router-dom';
import AnimatedCounter from '../ui/AnimatedCounter';
import Portrait from '../ui/Portrait';
import SiteLogo from '../ui/SiteLogo';
import { PanelTitle } from '../ui/StoryCard';

export default function HeroBroadcast() {
  return (
    <article className="ndtv-top__lead">
      <PanelTitle>Profile</PanelTitle>
      <div className="ndtv-top__profile">
        <figure className="ndtv-top__portrait">
          <Portrait priority sizes="280px" />
        </figure>
        <div className="ndtv-top__lead-body">
          <SiteLogo layout="full" className="ndtv-top__masthead" />
          <h1 className="ndtv-top__headline">
            The Media Queen <span>of India</span>
          </h1>
          <p className="ndtv-top__dek">
            Three decades shaping national discourse — from pioneering broadcast in Northeast India
            to columns in Eurasia Review and commentary that bridges policy with public understanding.
          </p>
          <p className="ndtv-top__meta">
            Journalist · Columnist · <AnimatedCounter target={30} suffix="+" /> Years in Media
          </p>
          <div className="ndtv-top__actions">
            <Link to="/#channels" className="btn btn--primary">Opinion Sections</Link>
            <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn--outline">Connect</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
