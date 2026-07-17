import { TICKER_ITEMS } from '../../data/site';
import AnimateOnScroll from '../ui/AnimateOnScroll';

export default function OnTheRecordSection() {
  return (
    <section className="on-record" aria-label="On the record">
      <div className="on-record__accent" aria-hidden="true" />

      <div className="on-record__inner">
        <AnimateOnScroll variant="up">
          <header className="on-record__header">
            <span className="on-record__eyebrow">Professional credentials</span>
            <h2 className="on-record__title">On the Record</h2>
            <p className="on-record__desc">
              Three decades of broadcast leadership, editorial authority, and public commentary
              across Indian and international media.
            </p>
          </header>
        </AnimateOnScroll>

        <ul className="on-record__grid">
          {TICKER_ITEMS.map((item, i) => (
            <AnimateOnScroll key={item} variant="up" delay={120 + i * 90} as="li">
              <div className="on-record__card">
                <span className="on-record__index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="on-record__arrow" aria-hidden="true">▸</span>
                <p className="on-record__text">{item}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </ul>
      </div>
    </section>
  );
}
