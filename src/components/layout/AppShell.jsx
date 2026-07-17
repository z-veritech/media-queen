import Navbar from './Navbar';
import Footer from './Footer';
import NewsTicker from './NewsTicker';
import GovStrip from './GovStrip';
import PlatformConnect from './PlatformConnect';

export default function AppShell({ children }) {
  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">Skip to main content</a>
      <div className="site-chrome">
        <GovStrip />
        <Navbar />
        <div className="news-ticker-wrap">
          <div className="container">
            <NewsTicker />
          </div>
        </div>
      </div>
      <main id="main" className="app-main">{children}</main>
      <PlatformConnect />
      <Footer />
    </div>
  );
}
