function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M20 20L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function SidebarSearch({
  id,
  label,
  eyebrow,
  title,
  desc,
  placeholder,
  query,
  onQueryChange,
  resultsId,
  accent = 'warm',
}) {
  const hasQuery = query.trim().length > 0;

  return (
    <section className={`sidebar-search sidebar-search--${accent}`} aria-label={label}>
      <header className="sidebar-search__header">
        <span className="sidebar-search__eyebrow">{eyebrow}</span>
        <h2 className="sidebar-search__title">{title}</h2>
        {desc && <p className="sidebar-search__desc">{desc}</p>}
      </header>

      <form className="sidebar-search__form" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={id} className="visually-hidden">
          {label}
        </label>
        <div className="sidebar-search__field">
          <span className="sidebar-search__field-icon">
            <SearchIcon />
          </span>
          <input
            id={id}
            name={id}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={placeholder}
            className="sidebar-search__input"
            autoComplete="off"
            enterKeyHint="search"
            aria-controls={resultsId}
          />
          {hasQuery && (
            <button
              type="button"
              className="sidebar-search__clear"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
        {hasQuery && (
          <button
            type="button"
            className="sidebar-search__reset btn btn--outline btn--sm"
            onClick={() => onQueryChange('')}
          >
            Reset search
          </button>
        )}
      </form>
    </section>
  );
}
