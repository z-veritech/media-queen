import { Link, useLocation } from 'react-router-dom';
import { ROLES } from '../../data/site';
import { ABOUT_PAGE } from '../../data/aboutPage';
import SiteLogo from '../ui/SiteLogo';
import GovSeal from '../ui/GovSeal';
import SocialLinks from '../ui/SocialLinks';
import { getContactTo } from '../../utils/connect';

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 5c0-.55.45-1 1-1h2.3c.46 0 .86.31.97.76l.8 3.2a1 1 0 0 1-.28.95l-1.4 1.4a13 13 0 0 0 5.3 5.3l1.4-1.4a1 1 0 0 1 .95-.28l3.2.8c.45.11.76.51.76.97V19c0 .55-.45 1-1 1A15 15 0 0 1 4 5Z" strokeLinejoin="round" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z" strokeLinejoin="round" />
    </svg>
  );
}

const PHONE_TEL = ABOUT_PAGE.contact.phone.replace(/[^\d+]/g, '');

const LAST_UPDATED = new Date().toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export default function Footer() {
  const { pathname } = useLocation();
  const contactTo = getContactTo(pathname);

  return (
    <footer className="footer">
      <div className="footer__tricolour" aria-hidden="true">
        <span className="footer__tricolour-band footer__tricolour-band--warm" />
        <span className="footer__tricolour-band footer__tricolour-band--neutral" />
        <span className="footer__tricolour-band footer__tricolour-band--cool" />
      </div>
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <GovSeal size={44} className="footer__seal" />
              <SiteLogo variant="light" layout="compact" />
            </Link>
            <p>
              The Media Queen of India — shaping governance, media, and policy discourse for a
              stronger Bharat.
            </p>
            <p className="footer__brand-official">
              Official platform of Manoranjana Gupta · Journalist · Columnist · Media Commentator
            </p>
            <img
              src="/signature.png"
              alt="Signature of Manoranjana Gupta"
              className="footer__signature"
              width="543"
              height="206"
              loading="lazy"
            />
          </div>
          <div className="footer__links">
            <div className="footer__col">
              <h4>Opinion Sections</h4>
              {ROLES.map((r) => (
                <Link key={r.id} to={r.path}>{r.shortTitle}</Link>
              ))}
            </div>
            <div className="footer__col">
              <h4>Media &amp; Publications</h4>
              <Link to="/blog">Blog &amp; Columns</Link>
              <Link to="/videos">The Last Word — Videos</Link>
              <Link to="/#instagram">Instagram Feed</Link>
              <a href="https://www.eurasiareview.com/author/manoranjana-gupta/" target="_blank" rel="noopener noreferrer">
                Eurasia Review
              </a>
              <a href="https://manoranjana2019.wordpress.com/" target="_blank" rel="noopener noreferrer">
                WordPress Archive
              </a>
            </div>
            <div className="footer__col footer__col--connect">
              <h4>Connect</h4>
              <address className="footer__contact">
                <span className="footer__contact-item">
                  <PinIcon />
                  <span>{ABOUT_PAGE.contact.address}</span>
                </span>
                <a className="footer__contact-item" href={`tel:${PHONE_TEL}`}>
                  <PhoneIcon />
                  <span>{ABOUT_PAGE.contact.phone}</span>
                </a>
                <Link className="footer__contact-item" to={contactTo}>
                  <ChatIcon />
                  <span>Send a message</span>
                </Link>
              </address>
              <SocialLinks variant="icons" className="footer__social" />
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; 2026 Manoranjana Gupta. All rights reserved. Content owned &amp; maintained by
            the Office of Manoranjana Gupta.
          </p>
          <p className="footer__meta">
            Last updated: {LAST_UPDATED} &middot; New Delhi, Bharat
          </p>
        </div>
      </div>
    </footer>
  );
}
