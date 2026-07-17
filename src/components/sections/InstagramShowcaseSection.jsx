import { Link } from 'react-router-dom';
import { INSTAGRAM_POSTS, INSTAGRAM_PROFILE } from '../../data/instagramPosts';
import { getInstagramProfileUrl } from '../../data/instagram';
import {
  formatCount,
  formatInstagramDate,
  instagramTypeLabel,
} from '../../utils/instagram';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SocialIcon from '../ui/SocialIcon';

function truncateText(text, max = 70) {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max).trim()}…`;
}

function InstagramCard({ post }) {
  const typeLabel = instagramTypeLabel(post.type, post.carouselCount);

  return (
    <a
      href={post.postUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="instagram-showcase__card"
      aria-label={post.title}
    >
      <div className="instagram-showcase__media">
        <ImageWithFallback src={post.image} alt="" fallbackLabel={post.title} />
        {post.type !== 'image' && (
          <span className="instagram-showcase__type" aria-hidden="true">
            {post.type === 'video' ? '▶' : '◫'}
          </span>
        )}
      </div>

      <div className="instagram-showcase__overlay">
        <div className="instagram-showcase__overlay-inner">
          <span className="instagram-showcase__overlay-tag">{typeLabel}</span>
          <p className="instagram-showcase__caption">{truncateText(post.caption || post.title)}</p>
          <div className="instagram-showcase__meta">
            <time dateTime={post.published}>{formatInstagramDate(post.published)}</time>
            {post.likes > 0 && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{formatCount(post.likes)} likes</span>
              </>
            )}
          </div>
        </div>
      </div>
    </a>
  );
}

export default function InstagramShowcaseSection({ count = 8 }) {
  const posts = INSTAGRAM_POSTS.slice(0, count);
  if (posts.length === 0) return null;

  return (
    <section className="instagram-showcase" id="instagram" aria-label="Instagram feed">
      <div className="instagram-showcase__band" aria-hidden="true">
        <span className="instagram-showcase__band-warm" />
        <span className="instagram-showcase__band-neutral" />
        <span className="instagram-showcase__band-cool" />
      </div>

      <div className="instagram-showcase__inner">
        <AnimateOnScroll variant="up">
          <header className="instagram-showcase__header">
            <div className="instagram-showcase__profile">
              <span className="instagram-showcase__icon" aria-hidden="true">
                <SocialIcon platform="instagram" />
              </span>
              <div>
                <span className="instagram-showcase__eyebrow">Social feed</span>
                <h2 className="instagram-showcase__title">Instagram</h2>
                <p className="instagram-showcase__handle">@{INSTAGRAM_PROFILE.username}</p>
              </div>
            </div>

            <div className="instagram-showcase__stats">
              <div className="instagram-showcase__stat">
                <span className="instagram-showcase__stat-num">
                  {formatCount(INSTAGRAM_PROFILE.followers)}
                </span>
                <span className="instagram-showcase__stat-label">Followers</span>
              </div>
              <div className="instagram-showcase__stat">
                <span className="instagram-showcase__stat-num">
                  {INSTAGRAM_PROFILE.postCount.toLocaleString('en-IN')}
                </span>
                <span className="instagram-showcase__stat-label">Posts</span>
              </div>
            </div>

            <div className="instagram-showcase__actions">
              <a
                href={getInstagramProfileUrl()}
                className="btn btn--primary btn--sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow on Instagram
              </a>
              <Link to="/instagram" className="btn btn--outline btn--sm instagram-showcase__view-all">
                View Feed
              </Link>
            </div>
          </header>
        </AnimateOnScroll>

        <ul className="instagram-showcase__grid">
          {posts.map((post, i) => (
            <AnimateOnScroll key={post.id} variant="up" delay={80 + i * 50} as="li">
              <InstagramCard post={post} />
            </AnimateOnScroll>
          ))}
        </ul>
      </div>
    </section>
  );
}
