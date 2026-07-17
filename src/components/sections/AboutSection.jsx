import AnimateOnScroll from '../ui/AnimateOnScroll';
import AnimatedCounter from '../ui/AnimatedCounter';
import Portrait from '../ui/Portrait';
import { Link } from 'react-router-dom';
import { PanelTitle } from '../ui/StoryCard';

export default function AboutSection({ sidebar = false }) {
  if (sidebar) {
    return (
      <div className="ndtv-sidebar-block ndtv-sidebar-block--about" id="about">
        <PanelTitle>Studio Profile</PanelTitle>
        <AnimateOnScroll variant="up" className="ndtv-about-sidebar-wrap">
          <div className="ndtv-about-sidebar">
            <figure className="ndtv-about-sidebar__photo">
              <Portrait variant="studio" sizes="(max-width: 1023px) 100vw, 360px" />
            </figure>
            <div className="ndtv-about-sidebar__body">
              <h3>A Senior Voice in Indian Media &amp; Public Commentary</h3>
              <p>
                Manoranjana Gupta is a journalist, columnist, and television opinion leader with more than three
                decades of experience in Indian media. She founded and led North East Television as Chairman &amp;
                CEO — building the region&rsquo;s first private 24-hour satellite news network — and later served as
                Editor-in-Chief of Frontier TV.
              </p>
              <blockquote className="about-quote">
                &ldquo;Bridging public understanding with informed commentary — one story, one column at a time.&rdquo;
              </blockquote>
              <p>
                Co-author of <em>Ink, Saffron &amp; Freedom: The Last Word</em> and host of{' '}
                <em>The Last Word with Manoranjana</em>. Honours in Mathematics, Lady Shri Ram College, University
                of Delhi.
              </p>
              <div className="hero-broadcast__stat about-stat">
                <div className="hero-broadcast__stat-num">
                  <AnimatedCounter target={30} suffix="+" />
                </div>
                <div className="hero-broadcast__stat-label">Years in Broadcast &amp; Print Media</div>
              </div>
              <Link to="/about" className="btn btn--outline btn--sm about-sidebar__cta">Full Biography</Link>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    );
  }

  return (
    <div className="ndtv-block broadcast-section" id="about">
      <PanelTitle>Studio Profile</PanelTitle>
      <div className="ndtv-about-grid">
        <AnimateOnScroll variant="left">
          <figure className="ndtv-about-grid__photo">
            <Portrait variant="studio" sizes="(max-width: 768px) 100vw, 280px" />
          </figure>
        </AnimateOnScroll>
        <AnimateOnScroll variant="right" delay={80}>
          <div className="ndtv-about-grid__body">
            <h3>A Senior Voice in Indian Media &amp; Public Commentary</h3>
            <p>
              Manoranjana Gupta is a journalist, columnist, and television opinion leader with more than three decades
              of experience in Indian media. She founded and led North East Television as Chairman &amp; CEO —
              building the region&rsquo;s first private 24-hour satellite news network — and later served as
              Editor-in-Chief of Frontier TV.
            </p>
            <blockquote className="about-quote">
              &ldquo;Bridging public understanding with informed commentary — one story, one column at a time.&rdquo;
            </blockquote>
            <p>
              She is co-author of <em>Ink, Saffron &amp; Freedom: The Last Word</em>, and host of{' '}
              <em>The Last Word with Manoranjana</em>. She holds an Honours degree in Mathematics from Lady Shri Ram
              College, University of Delhi.
            </p>
            <div className="hero-broadcast__stat about-stat">
              <div className="hero-broadcast__stat-num">
                <AnimatedCounter target={30} suffix="+" />
              </div>
              <div className="hero-broadcast__stat-label">Years in Broadcast &amp; Print Media</div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </div>
  );
}
