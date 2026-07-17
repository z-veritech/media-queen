import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { INSTAGRAM_ACCOUNT, getInstagramProfileUrl } from '../data/instagram';
import { INSTAGRAM_POSTS, INSTAGRAM_POSTS_FETCHED_AT, INSTAGRAM_PROFILE } from '../data/instagramPosts';
import InstagramCard from '../components/ui/InstagramCard';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import OnAirBadge from '../components/ui/OnAirBadge';
import NewsPageShell from '../components/layout/NewsPageShell';
import InstagramPageSidebar from '../components/sections/InstagramPageSidebar';
import { PanelTitle } from '../components/ui/StoryCard';
import { getTopInstagramPosts } from '../utils/instagram';

export default function Instagram() {
  const profileUrl = getInstagramProfileUrl();
  const fetchedLabel = INSTAGRAM_POSTS_FETCHED_AT
    ? new Date(INSTAGRAM_POSTS_FETCHED_AT).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;
  const totalOnChannel = INSTAGRAM_PROFILE?.postCount || INSTAGRAM_POSTS.length;

  const topPosts = useMemo(
    () => getTopInstagramPosts(INSTAGRAM_POSTS, 5),
    [],
  );

  return (
    <NewsPageShell
      className="news-page--instagram"
      asideLabel="Top posts and profile"
      main={
        <>
          <section className="ndtv-panel ndtv-page-head" aria-label={INSTAGRAM_ACCOUNT.label}>
            <div className="ndtv-page-head__body">
              <p className="page-hero-broadcast__breadcrumb">
                <Link to="/">Home</Link> / Instagram
              </p>
              <OnAirBadge label="Social" />
              <h1>{INSTAGRAM_ACCOUNT.label}</h1>
              <p className="ndtv-page-head__subtitle">
                Photos and posts from{' '}
                <a href={profileUrl} target="_blank" rel="noopener noreferrer">
                  @{INSTAGRAM_ACCOUNT.handle}
                </a>{' '}
                — behind-the-scenes media work and public commentary.
              </p>
              <p className="ndtv-page-head__meta">
                {INSTAGRAM_POSTS.length} posts loaded
                {totalOnChannel > INSTAGRAM_POSTS.length
                  ? ` of ${totalOnChannel.toLocaleString('en-IN')} on the channel`
                  : ` from ${INSTAGRAM_PROFILE?.fullName || INSTAGRAM_ACCOUNT.name}`}
                {fetchedLabel && ` · Updated ${fetchedLabel}`} ·{' '}
                <a href={profileUrl} target="_blank" rel="noopener noreferrer">See everything on Instagram</a>
              </p>
            </div>
          </section>

          <section className="ndtv-block ndtv-panel--grow media-feed-page" aria-label="All posts">
            <PanelTitle>Feed — All Posts</PanelTitle>
            <div className="media-feed-grid">
              {INSTAGRAM_POSTS.map((post, i) => (
                <AnimateOnScroll key={post.id} variant="up" delay={i * 30}>
                  <InstagramCard post={post} />
                </AnimateOnScroll>
              ))}
            </div>
          </section>
        </>
      }
      aside={<InstagramPageSidebar topPosts={topPosts} />}
    />
  );
}
