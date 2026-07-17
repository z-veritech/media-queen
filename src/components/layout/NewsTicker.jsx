import { Link } from 'react-router-dom';
import { TICKER_NEWS, TICKER_MAX_CHARS } from '../../data/site';

function truncateHeadline(text, max = TICKER_MAX_CHARS) {
  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace > max * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.trim()}…`;
}

function TickerItem({ item }) {
  const headline = truncateHeadline(item.title);
  const content = (
    <>
      <span className="news-ticker__tag">{item.tag}</span>
      <span className="news-ticker__headline">{headline}</span>
    </>
  );

  if (item.external) {
    return (
      <a
        href={item.url}
        className="news-ticker__item"
        target="_blank"
        rel="noopener noreferrer"
        title={item.title}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={item.url} className="news-ticker__item" title={item.title}>
      {content}
    </Link>
  );
}

export default function NewsTicker() {
  const items = [...TICKER_NEWS, ...TICKER_NEWS];

  return (
    <div className="news-ticker" role="marquee" aria-label="Breaking news headlines">
      <div className="news-ticker__label" aria-hidden="true">
        <span className="news-ticker__label-full">Breaking News</span>
        <span className="news-ticker__label-short">Live</span>
      </div>
      <div className="news-ticker__track">
        <div className="news-ticker__content">
          {items.map((item, i) => (
            <TickerItem key={`${item.url}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
