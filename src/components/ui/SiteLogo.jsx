/**
 * News masthead — typographic wordmark in chrome; signature in hero lead.
 */
export default function SiteLogo({ variant = 'dark', layout = 'compact', className = '' }) {
  const isLight = variant === 'light';
  const signatureSrc = isLight ? '/logo-signature-light.png' : '/logo-signature.png';

  if (layout === 'full') {
    return (
      <div
        className={[
          'site-masthead',
          'site-masthead--full',
          `site-masthead--${variant}`,
          className,
        ].filter(Boolean).join(' ')}
      >
        <img
          src={signatureSrc}
          alt="Manoranjana Gupta"
          className="site-masthead__mark"
          width={559}
          height={218}
          decoding="async"
        />
        <span className="site-masthead__tagline">The Media Queen of India</span>
      </div>
    );
  }

  if (layout === 'sign') {
    return (
      <div
        className={[
          'site-masthead',
          'site-masthead--sign',
          `site-masthead--${variant}`,
          className,
        ].filter(Boolean).join(' ')}
      >
        <img
          src="/signature.png"
          alt="Manoranjana Gupta"
          className="site-masthead__sign"
          width={543}
          height={206}
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div
      className={[
        'site-masthead',
        'site-masthead--type',
        `site-masthead--${variant}`,
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="site-masthead__wordmark">Manoranjana Gupta</span>
      <span className="site-masthead__rule" aria-hidden="true" />
    </div>
  );
}
