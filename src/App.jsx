import { Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import ScrollToHash from './components/layout/ScrollToHash';
import PageTransition from './components/layout/PageTransition';
import SignaturePreloader from './components/ui/SignaturePreloader';
import Home from './pages/Home';
import ThoughtLeader from './pages/ThoughtLeader';
import MediaPowerhouse from './pages/MediaPowerhouse';
import PolicyAdvisor from './pages/PolicyAdvisor';
import PoliticalConsultant from './pages/PoliticalConsultant';
import TheCorePersonal from './pages/TheCorePersonal';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Videos from './pages/Videos';
import Instagram from './pages/Instagram';
import About from './pages/About';

export default function App() {
  return (
    <AppShell>
      <SignaturePreloader />
      <ScrollToHash />
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/thought-leader" element={<ThoughtLeader />} />
          <Route path="/media-powerhouse" element={<MediaPowerhouse />} />
          <Route path="/policy-advisor" element={<PolicyAdvisor />} />
          <Route path="/political-commentary" element={<PoliticalConsultant />} />
          <Route path="/the-core-personal" element={<TheCorePersonal />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/instagram" element={<Instagram />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </PageTransition>
    </AppShell>
  );
}
