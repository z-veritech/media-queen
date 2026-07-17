import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import SocialIcon from './SocialIcon';
import {
  SHARE_TARGETS,
  INSTAGRAM_PROFILE_URL,
  canNativeShare,
  nativeShare,
} from '../../utils/share';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NativeShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Curated channels for the compact dropdown (drops Instagram, LinkedIn, email). */
const DROPDOWN_CHANNELS = ['whatsapp', 'facebook', 'x', 'telegram'];

const LOCAL_ICONS = {
  whatsapp: WhatsAppIcon,
  telegram: TelegramIcon,
  email: MailIcon,
};

function SharePlatformIcon({ platform }) {
  const Local = LOCAL_ICONS[platform];
  if (Local) {
    return (
      <span className={`social-icon social-icon--${platform}`}>
        <Local />
      </span>
    );
  }
  return <SocialIcon platform={platform} />;
}

/**
 * Share a specific piece of content (article, video, post).
 * Distinct from Connect/follow UI — use on the content itself.
 *
 * Channels: native OS share sheet (mobile), WhatsApp, Facebook/Meta, Instagram,
 * X, LinkedIn, Telegram, email, and copy-link.
 *
 * variant: 'inline' — label + icons in one row (cards)
 *          'stacked' — label above icons (article footers)
 *          'icons' — icon row only
 *          'dropdown' — compact "Share" button revealing a single-line menu
 */
export default function ContentShare({
  title,
  url,
  label = 'Share',
  variant = 'inline',
  iconOnly = false,
  className = '',
}) {
  const [toast, setToast] = useState('');
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState(null);
  const wrapperRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const resolvedUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

  const toggleMenu = useCallback(() => {
    setOpen((v) => {
      const next = !v;
      if (next && toggleRef.current) {
        const r = toggleRef.current.getBoundingClientRect();
        setMenuPos({ top: r.bottom + 8, right: window.innerWidth - r.right });
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      const t = e.target;
      if (wrapperRef.current && wrapperRef.current.contains(t)) return;
      if (menuRef.current && menuRef.current.contains(t)) return;
      setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onScroll = () => setOpen(false);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, [open]);

  const flash = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2400);
  }, []);

  const copyLink = useCallback(async () => {
    if (!resolvedUrl) return false;
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      return true;
    } catch {
      window.prompt('Copy this link:', resolvedUrl);
      return false;
    }
  }, [resolvedUrl]);

  const handleCopy = useCallback(async () => {
    if (await copyLink()) flash('Link copied');
  }, [copyLink, flash]);

  const handleNativeShare = useCallback(async () => {
    const shared = await nativeShare({ title, text: title, url: resolvedUrl });
    if (!shared && (await copyLink())) flash('Link copied');
  }, [title, resolvedUrl, copyLink, flash]);

  // Instagram has no web share-intent: use the OS sheet on mobile, otherwise
  // copy the link and open Instagram so it can be pasted into a story/bio/DM.
  const handleInstagram = useCallback(async () => {
    const shared = await nativeShare({ title, text: title, url: resolvedUrl });
    if (shared) return;
    const copied = await copyLink();
    flash(copied ? 'Link copied — paste into Instagram' : 'Opening Instagram…');
    window.open(INSTAGRAM_PROFILE_URL, '_blank', 'noopener,noreferrer');
  }, [title, resolvedUrl, copyLink, flash]);

  if (!title || !resolvedUrl) return null;

  const primary = SHARE_TARGETS.filter((t) => t.id === 'whatsapp' || t.id === 'facebook');
  const secondary = SHARE_TARGETS.filter((t) => t.id !== 'whatsapp' && t.id !== 'facebook');

  const targetLink = (target) => (
    <a
      key={target.id}
      href={target.getUrl(resolvedUrl, title)}
      className="social-icons__link"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={target.label}
    >
      <SharePlatformIcon platform={target.id} />
    </a>
  );

  const icons = (
    <div className="social-icons content-share__icons" role="group" aria-label={`${label}: ${title}`}>
      {canNativeShare() && (
        <button
          type="button"
          className="social-icons__link social-icons__link--native"
          onClick={handleNativeShare}
          aria-label="Share…"
        >
          <span className="social-icon social-icon--native">
            <NativeShareIcon />
          </span>
        </button>
      )}
      {primary.map(targetLink)}
      <button
        type="button"
        className="social-icons__link social-icons__link--ig"
        onClick={handleInstagram}
        aria-label="Share on Instagram"
      >
        <SocialIcon platform="instagram" />
      </button>
      {secondary.map(targetLink)}
      <button
        type="button"
        className="social-icons__link social-icons__link--copy"
        onClick={handleCopy}
        aria-label="Copy link"
      >
        <span className="social-icon social-icon--link">
          <LinkIcon />
        </span>
      </button>
      {toast && (
        <span className="content-share__toast" role="status" aria-live="polite">
          {toast}
        </span>
      )}
    </div>
  );

  if (variant === 'dropdown') {
    const dropdownTargets = DROPDOWN_CHANNELS
      .map((id) => SHARE_TARGETS.find((t) => t.id === id))
      .filter(Boolean);

    return (
      <div
        ref={wrapperRef}
        className={`content-share content-share--dropdown${iconOnly ? ' content-share--icon' : ''}${open ? ' is-open' : ''} ${className}`.trim()}
      >
        <button
          ref={toggleRef}
          type="button"
          className={`content-share__toggle${iconOnly ? ' content-share__toggle--icon' : ''}`}
          aria-haspopup="true"
          aria-expanded={open}
          aria-label={iconOnly ? `${label}: ${title}` : undefined}
          title={iconOnly ? label : undefined}
          onClick={toggleMenu}
        >
          <span className="social-icon social-icon--native">
            <NativeShareIcon />
          </span>
          {!iconOnly && <span className="content-share__toggle-label">{label}</span>}
          {!iconOnly && (
            <span className="content-share__toggle-chevron" aria-hidden="true">
              <ChevronIcon />
            </span>
          )}
        </button>

        {open && menuPos &&
          createPortal(
            <div
              ref={menuRef}
              className="content-share__menu content-share__menu--float"
              role="menu"
              style={{ top: `${menuPos.top}px`, right: `${menuPos.right}px` }}
            >
              <div className="social-icons content-share__icons" role="group" aria-label={`${label}: ${title}`}>
                {canNativeShare() && (
                  <button
                    type="button"
                    className="social-icons__link social-icons__link--native"
                    onClick={() => {
                      handleNativeShare();
                      setOpen(false);
                    }}
                    aria-label="Share…"
                  >
                    <span className="social-icon social-icon--native">
                      <NativeShareIcon />
                    </span>
                  </button>
                )}
                {dropdownTargets.map(targetLink)}
                <button
                  type="button"
                  className="social-icons__link social-icons__link--copy"
                  onClick={handleCopy}
                  aria-label="Copy link"
                >
                  <span className="social-icon social-icon--link">
                    <LinkIcon />
                  </span>
                </button>
              </div>
            </div>,
            document.body,
          )}

        {toast && (
          <span className="content-share__toast content-share__toast--float" role="status" aria-live="polite">
            {toast}
          </span>
        )}
      </div>
    );
  }

  if (variant === 'icons') {
    return <div className={`content-share content-share--icons ${className}`.trim()}>{icons}</div>;
  }

  if (variant === 'stacked') {
    return (
      <div className={`content-share content-share--stacked ${className}`.trim()}>
        <span className="content-share__label">{label}</span>
        {icons}
      </div>
    );
  }

  return (
    <div className={`content-share content-share--inline ${className}`.trim()}>
      <span className="content-share__label">{label}</span>
      {icons}
    </div>
  );
}
