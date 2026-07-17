/**
 * Sidebar category filter — a multi-select checkbox list that sits under the
 * search panel on the blog and video list pages. Every category is selected by
 * default; a master "All" checkbox toggles the whole set. Each row shows a
 * count badge.
 */
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SidebarFilter({
  eyebrow,
  title,
  desc,
  categories = [],
  selected = [],
  onToggle,
  onToggleAll,
  allLabel = 'All',
  totalCount,
  accent = 'saffron',
  label = 'Filter by category',
}) {
  if (categories.length <= 1) return null;

  const selectedSet = new Set(selected);
  const allSelected = categories.every((cat) => selectedSet.has(cat.id));
  const someSelected = !allSelected && selectedSet.size > 0;

  return (
    <section className={`sidebar-filter sidebar-filter--${accent}`} aria-label={label}>
      <header className="sidebar-filter__header">
        {eyebrow && <span className="sidebar-filter__eyebrow">{eyebrow}</span>}
        <h2 className="sidebar-filter__title">{title}</h2>
        {desc && <p className="sidebar-filter__desc">{desc}</p>}
      </header>

      <ul className="sidebar-filter__list">
        <li>
          <label className={`sidebar-filter__opt sidebar-filter__opt--all${allSelected ? ' is-active' : ''}`}>
            <input
              type="checkbox"
              className="sidebar-filter__input"
              checked={allSelected}
              ref={(el) => {
                if (el) el.indeterminate = someSelected;
              }}
              onChange={onToggleAll}
            />
            <span className="sidebar-filter__box" aria-hidden="true">
              <CheckIcon />
            </span>
            <span className="sidebar-filter__label">{allLabel}</span>
            {typeof totalCount === 'number' && (
              <span className="sidebar-filter__count">{totalCount}</span>
            )}
          </label>
        </li>

        {categories.map((cat) => {
          const checked = selectedSet.has(cat.id);
          return (
            <li key={cat.id}>
              <label className={`sidebar-filter__opt${checked ? ' is-active' : ''}`}>
                <input
                  type="checkbox"
                  className="sidebar-filter__input"
                  checked={checked}
                  onChange={() => onToggle(cat.id)}
                />
                <span className="sidebar-filter__box" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span className="sidebar-filter__label">{cat.label}</span>
                {typeof cat.count === 'number' && (
                  <span className="sidebar-filter__count">{cat.count}</span>
                )}
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
