const CREDENTIALS = [
  { num: '30+', label: 'Years in Media' },
  { num: 'LSR', label: 'Lady Shri Ram College, Delhi' },
  { num: 'NET', label: 'North East Television' },
  { num: 'ER', label: 'Eurasia Review Columnist' },
  { num: 'G20', label: 'Global Economic Forum' },
];

export default function CredentialsBar({ variant = 'default' }) {
  const isShowcase = variant === 'showcase';

  return (
    <section
      className={`credentials-bar${isShowcase ? ' credentials-bar--showcase' : ''}`}
      aria-label="Credentials"
    >
      {isShowcase ? (
        <div className="credentials-bar__band" aria-hidden="true">
          <span className="credentials-bar__band-warm" />
          <span className="credentials-bar__band-neutral" />
          <span className="credentials-bar__band-cool" />
        </div>
      ) : null}

      <div className="credentials-bar__inner">
        {CREDENTIALS.map((c) => (
          <div key={c.label} className="credentials-bar__item">
            <span className="credentials-bar__num">{c.num}</span>
            <span className="credentials-bar__label">{c.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
