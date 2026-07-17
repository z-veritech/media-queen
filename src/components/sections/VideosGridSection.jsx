import { useMemo, useState } from 'react';
import { YOUTUBE_VIDEOS } from '../../data/youtubeVideos';
import { YOUTUBE_CHANNEL, getChannelVideosUrl } from '../../data/youtube';
import { formatVideoDate, formatViewCount } from '../../utils/youtube';
import {
  VIDEO_CATEGORY_DEFS,
  matchesVideoCategory,
  getVideoCategoryLabel,
} from '../../utils/videoCategories';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import VideoPlayerModal from '../ui/VideoPlayerModal';

const VIDEO_TABS = [{ id: 'all', label: 'All' }, ...VIDEO_CATEGORY_DEFS];

function matchesTab(video, tab) {
  if (tab.id === 'all') return true;
  return matchesVideoCategory(video, tab);
}

export default function VideosGridSection({ count = 6 }) {
  const [activeTab, setActiveTab] = useState('all');
  const [activeVideo, setActiveVideo] = useState(null);

  const tabs = useMemo(
    () => VIDEO_TABS.filter((tab) => tab.id === 'all' || YOUTUBE_VIDEOS.some((v) => matchesTab(v, tab))),
    [],
  );

  const videos = useMemo(() => {
    const tab = VIDEO_TABS.find((t) => t.id === activeTab) || VIDEO_TABS[0];
    return YOUTUBE_VIDEOS.filter((v) => matchesTab(v, tab)).slice(0, count);
  }, [activeTab, count]);

  if (YOUTUBE_VIDEOS.length === 0) return null;

  return (
    <section className="home-video-showcase" id="videos" aria-label="Video commentary">
      <div className="home-video-showcase__inner">
        <header className="home-video-showcase__header">
          <div className="home-video-showcase__intro">
            <span className="home-video-showcase__eyebrow">Video Commentary</span>
            <h2 className="home-video-showcase__title">The Last Word</h2>
            <p className="home-video-showcase__desc">
              Broadcast insights, exclusive conversations, and commentary from{' '}
              {YOUTUBE_CHANNEL.name}.
            </p>
          </div>
          <a
            href={getChannelVideosUrl()}
            className="btn btn--outline btn--sm home-video-showcase__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            All Videos
          </a>
        </header>

        {tabs.length > 1 && (
          <div className="home-video-showcase__tabs" role="tablist" aria-label="Filter videos by topic">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`home-video-showcase__tab${activeTab === tab.id ? ' is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {videos.length === 0 ? (
          <p className="home-video-showcase__empty">No videos in this category yet.</p>
        ) : (
          <ul className="home-video-showcase__grid">
            {videos.map((video, i) => (
              <AnimateOnScroll key={video.id} variant="up" delay={i * 50}>
                <li>
                  <button
                    type="button"
                    className="home-video-showcase__card"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Play video: ${video.title}`}
                  >
                    <div className="home-video-showcase__media">
                      <ImageWithFallback src={video.thumbnail} alt="" fallbackLabel={video.title} />
                      <span className="home-video-showcase__play" aria-hidden="true">
                        <span className="home-video-showcase__play-icon">▶</span>
                      </span>
                      <span className="video-category-badge">{getVideoCategoryLabel(video)}</span>
                    </div>
                    <div className="home-video-showcase__body">
                      <span className="home-video-showcase__tag">Episode</span>
                      <h3>{video.title}</h3>
                      <p className="home-video-showcase__meta">
                        <time dateTime={video.published}>{formatVideoDate(video.published)}</time>
                        {video.views > 0 && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span>{formatViewCount(video.views)}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </button>
                </li>
              </AnimateOnScroll>
            ))}
          </ul>
        )}
      </div>

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
