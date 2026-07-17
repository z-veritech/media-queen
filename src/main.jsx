import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/global.css';
import './styles/masthead.css';
import './styles/ndtv-layout.css';
import './styles/animations.css';
import './styles/responsive.css';
import './styles/youtube-modal.css';
import './styles/media-feed.css';
import './styles/about-page.css';
import './styles/typewriter-quote.css';
import './styles/advisory-overview.css';
import './styles/podcast-showcase.css';
import './styles/video-showcase.css';
import './styles/on-the-record.css';
import './styles/instagram-showcase.css';
import './styles/connect-showcase.css';
import './styles/blog-showcase.css';
import './styles/headline-columns.css';
import './styles/featured-news.css';
import './styles/shorts-carousel.css';
import './styles/blog-page.css';
import './styles/videos-page.css';
import './styles/instagram-page.css';
import './styles/sidebar-search.css';
import './styles/social-channel-card.css';
import './styles/signature-preloader.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
