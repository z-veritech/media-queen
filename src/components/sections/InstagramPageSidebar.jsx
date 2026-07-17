import { INSTAGRAM_ACCOUNT, getInstagramProfileUrl } from '../../data/instagram';
import { INSTAGRAM_PROFILE } from '../../data/instagramPosts';
import {
  formatCount,
  formatEngagement,
  formatInstagramDate,
  instagramTypeLabel,
} from '../../utils/instagram';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SocialChannelCard from '../ui/SocialChannelCard';

export default function InstagramPageSidebar({ topPosts }) {
  const profileUrl = getInstagramProfileUrl();

  return (
    <div className="instagram-sidebar-rail">
      <section className="instagram-sidebar-panel" aria-label="Most popular posts">
        <header className="instagram-sidebar-panel__header">
          <span className="instagram-sidebar-panel__eyebrow">Audience favourites</span>
          <h2 className="instagram-sidebar-panel__title">Most Viewed</h2>
          <p className="instagram-sidebar-panel__desc">Top 5 posts by likes and engagement.</p>
        </header>

        <ol className="instagram-sidebar-list">
          {topPosts.map((post, i) => (
            <AnimateOnScroll key={post.id} variant="up" delay={60 + i * 50} as="li">
              <a
                href={post.postUrl}
                className="instagram-sidebar-list__item"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={post.title}
              >
                <span className="instagram-sidebar-list__rank" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="instagram-sidebar-list__media">
                  <ImageWithFallback src={post.image} alt="" fallbackLabel={post.title} />
                  {post.type !== 'image' && (
                    <span className="instagram-sidebar-list__badge" aria-hidden="true">
                      {post.type === 'video' ? '▶' : '◫'}
                    </span>
                  )}
                </div>
                <div className="instagram-sidebar-list__body">
                  <span className="instagram-sidebar-list__tag">
                    {instagramTypeLabel(post.type, post.carouselCount)}
                  </span>
                  <h3>{post.title}</h3>
                  <p className="instagram-sidebar-list__meta">
                    {formatEngagement(post) && <span>{formatEngagement(post)}</span>}
                    {formatEngagement(post) && post.published && <span aria-hidden="true"> · </span>}
                    {post.published && (
                      <time dateTime={post.published}>{formatInstagramDate(post.published)}</time>
                    )}
                  </p>
                </div>
              </a>
            </AnimateOnScroll>
          ))}
        </ol>
      </section>

      <SocialChannelCard
        platform="instagram"
        title={INSTAGRAM_PROFILE?.fullName || INSTAGRAM_ACCOUNT.name}
        handle={INSTAGRAM_ACCOUNT.handle}
        url={profileUrl}
        stats={[
          { value: formatCount(INSTAGRAM_PROFILE?.followers), label: 'Followers' },
          { value: INSTAGRAM_PROFILE?.postCount?.toLocaleString('en-IN') || '—', label: 'Posts' },
        ]}
        ctaLabel="Follow on Instagram"
      />
    </div>
  );
}
