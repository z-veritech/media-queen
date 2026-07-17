/**
 * Dense zero-gap page shell — full-width grid with a stacked main column
 * and a right sidebar rail, both built from ndtv-panel chrome so every
 * page shares the same seams, accents, and density.
 */
export default function NewsPageShell({ main, aside, asideLabel = 'More from the platform', full = null, className = '' }) {
  const hasAside = aside != null && aside !== false;

  return (
    <div className={`news-page${className ? ` ${className}` : ''}`}>
      <div className="container">
        <div
          className={`news-page__grid news-page__grid--page${hasAside ? '' : ' news-page__grid--full'}`}
        >
          <section className="news-page__cell news-page__cell--primary news-page__stack">
            {main}
          </section>
          {hasAside ? (
            <aside
              className="news-page__cell news-page__cell--secondary news-page__stack"
              aria-label={asideLabel}
            >
              {aside}
            </aside>
          ) : null}
          {full ? <div className="news-page__cell news-page__cell--full">{full}</div> : null}
        </div>
      </div>
    </div>
  );
}
