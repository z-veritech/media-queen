import FeaturedNewsSection from '../components/sections/FeaturedNewsSection';
import ProfileBand from '../components/sections/ProfileBand';
import PodcastShowcase from '../components/sections/PodcastShowcase';
import AdvisoryOverview from '../components/sections/AdvisoryOverview';
import TypewriterQuote from '../components/sections/TypewriterQuote';
import HomeStrip from '../components/sections/HomeStrip';
import AboutSection from '../components/sections/AboutSection';
import OnTheRecordSection from '../components/sections/OnTheRecordSection';
import BlogShowcaseSection from '../components/sections/BlogShowcaseSection';
import HeadlineColumnsSection from '../components/sections/HeadlineColumnsSection';
import VideosGridSection from '../components/sections/VideosGridSection';
import CredentialsBar from '../components/ui/CredentialsBar';
import YouTubeAutoplayModal from '../components/ui/YouTubeAutoplayModal';
import InstagramShowcaseSection from '../components/sections/InstagramShowcaseSection';

function HomeDivider({ major = false }) {
  return <hr className={`home-divider${major ? ' home-divider--major' : ''}`} aria-hidden="true" />;
}

export default function Home() {
  return (
    <>
      <YouTubeAutoplayModal />

      <div className="news-page news-page--home">
        <div className="container">
          <section className="home-section" aria-label="Profile">
            <ProfileBand />
          </section>

          <HomeDivider />

          <PodcastShowcase />

          <HomeDivider />

          <AdvisoryOverview />

          <HomeDivider />

          <div className="home-layout">
            <TypewriterQuote />

            <HomeDivider />

            <section className="home-section" id="channels" aria-label="Opinion channels">
              <HomeStrip />
            </section>

            <HomeDivider major />

            <section className="home-section" aria-label="From the blog">
              <BlogShowcaseSection count={5} />
            </section>

            <HomeDivider />

            <section className="home-section" aria-label="More reading">
              <HeadlineColumnsSection count={6} />
            </section>

            <HomeDivider major />

            <div className="home-body" id="hero">
              <div className="home-body__main">
                <section className="home-section" aria-label="Featured coverage">
                  <FeaturedNewsSection />
                </section>
              </div>

              <aside className="home-body__side" aria-label="Sidebar">
                <section className="home-section" id="about">
                  <AboutSection sidebar />
                </section>
              </aside>

              <HomeDivider major />

              <section className="home-body__wide home-section" aria-label="Credentials">
                <CredentialsBar variant="showcase" />
              </section>

              <HomeDivider />

              <section className="home-body__wide home-section" aria-label="On the record">
                <OnTheRecordSection />
              </section>

              <HomeDivider />

              <section className="home-body__wide home-section" aria-label="Videos">
                <VideosGridSection count={6} />
              </section>

              <HomeDivider major />

              <section className="home-body__wide home-section" aria-label="Instagram">
                <InstagramShowcaseSection count={8} />
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
