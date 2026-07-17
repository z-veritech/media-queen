import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../data/site';
import SiteLogo from '../ui/SiteLogo';
import { getContactTo } from '../../utils/connect';

const TODAY = new Date().toLocaleDateString('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const contactTo = getContactTo(location.pathname);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href, to) => {
    if (to?.hash === '#contact' || href === '#contact' || href?.endsWith?.('#contact')) {
      return location.hash === '#contact';
    }
    if (href.startsWith('/#')) return location.pathname === '/' && location.hash === href.slice(1);
    if (href === '/blog') return location.pathname === '/blog' || location.pathname.startsWith('/blog/');
    if (href === '/videos') return location.pathname === '/videos';
    return location.pathname === href;
  };

  return (
    <header className="site-header">
      <div className="site-header__edition">
        <div className="container site-header__edition-inner">
          <span>Official Platform &middot; Bharat</span>
          <span className="site-header__edition-tag">Manoranjana Gupta &mdash; The Media Queen of India</span>
          <span className="site-header__edition-date">{TODAY} &middot; New Delhi</span>
        </div>
      </div>
      <nav className="navbar" aria-label="Main navigation">
        {open && (
          <button
            type="button"
            className="navbar__backdrop"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
          />
        )}
        <div className="navbar__inner">
            <Link to="/" className="navbar__logo navbar__brand" aria-label="Manoranjana Gupta — Home" onClick={() => setOpen(false)}>
              <img
                src="/crown-logo.png"
                alt=""
                className="brand-mark navbar__crown"
                width={44}
                height={44}
              />
              <SiteLogo layout="sign" />
            </Link>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>

          <ul id="site-nav" className={`navbar__links${open ? ' open' : ''}`}>
            {NAV_LINKS.map((link) => {
              const to = link.label === 'Connect' ? contactTo : link.href;
              return (
                <li key={link.label}>
                  <Link
                    to={to}
                    className={isActive(link.href, to) ? 'active' : ''}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
