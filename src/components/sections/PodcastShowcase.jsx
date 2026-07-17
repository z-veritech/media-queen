import { useMemo } from 'react';
import { YOUTUBE_VIDEOS } from '../../data/youtubeVideos';
import { YOUTUBE_CHANNEL, getChannelVideosUrl, getYouTubeEmbedUrl } from '../../data/youtube';
import { formatVideoDate, formatViewCount } from '../../utils/youtube';
import ImageWithFallback from '../ui/ImageWithFallback';
import AnimateOnScroll from '../ui/AnimateOnScroll';

const PODCAST_COUNT = 4;

function LivePodcastPlayer({ video }) {
  const embedSrc = useMemo(
    () => getYouTubeEmbedUrl(video.id, { autoplay: true, mute: true, loop: true }),
    [video.id],
  );

  return (
    <div className="podcast-showcase__live">
      <div className="podcast-showcase__live-head">
        <span className="podcast-showcase__live-badge">
          <span className="podcast-showcase__live-dot-wrap" aria-hidden="true">
            <span className="podcast-showcase__live-dot" />
            <span className="podcast-showcase__live-dot-ring" />
            <span className="podcast-showcase__live-dot-ring podcast-showcase__live-dot-ring--delay" />
          </span>
          Live
        </span>
        <span className="podcast-showcase__live-label">Now playing</span>
      </div>

      <div className="podcast-showcase__live-player">
        <iframe
          src={embedSrc}
          title={`${YOUTUBE_CHANNEL.series} — ${video.title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
          tabIndex={-1}
        />
        <a
          href={video.watchUrl}
          className="podcast-showcase__live-hit"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${video.title} on YouTube`}
        >
          <span className="podcast-showcase__live-cta">
            <span aria-hidden="true">▶</span>
            Watch on YouTube
          </span>
        </a>
      </div>

      <div className="podcast-showcase__live-footer">
        <p className="podcast-showcase__live-series">{YOUTUBE_CHANNEL.series}</p>
        <p className="podcast-showcase__live-title">{video.title}</p>
      </div>
    </div>
  );
}

function PodcastEpisodeCard({ video, index }) {
  return (
    <AnimateOnScroll variant="up" delay={index * 70} as="li">
      <a
        href={video.watchUrl}
        className="podcast-showcase__episode"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="podcast-showcase__episode-media">
          <ImageWithFallback src={video.thumbnail} alt="" fallbackLabel={video.title} />
          <span className="podcast-showcase__episode-play" aria-hidden="true">▶</span>
          <span className="podcast-showcase__episode-num" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="podcast-showcase__episode-body">
          <span className="podcast-showcase__episode-tag">Podcast</span>
          <h3 className="podcast-showcase__episode-title">{video.title}</h3>
          <p className="podcast-showcase__episode-meta">
            <time dateTime={video.published}>{formatVideoDate(video.published)}</time>
            {video.views > 0 && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{formatViewCount(video.views)}</span>
              </>
            )}
          </p>
        </div>
      </a>
    </AnimateOnScroll>
  );
}

export default function PodcastShowcase() {
  const episodes = YOUTUBE_VIDEOS.slice(0, PODCAST_COUNT);
  const liveVideo = episodes[0];

  if (!liveVideo) return null;

  return (
    <section className="podcast-showcase" aria-label="Podcast showcase">
      <div className="podcast-showcase__recent">
        <header className="podcast-showcase__header">
          <div>
            <span className="podcast-showcase__eyebrow">The Last Word</span>
            <h2 className="podcast-showcase__title">Latest Podcasts</h2>
            <p className="podcast-showcase__desc">
              Exclusive conversations and commentary from {YOUTUBE_CHANNEL.name}.
            </p>
          </div>
          <a
            href={getChannelVideosUrl()}
            className="btn btn--outline btn--sm podcast-showcase__all"
            target="_blank"
            rel="noopener noreferrer"
          >
            All episodes
          </a>
        </header>

        <ul className="podcast-showcase__grid">
          {episodes.map((video, i) => (
            <PodcastEpisodeCard key={video.id} video={video} index={i} />
          ))}
        </ul>
      </div>

      <LivePodcastPlayer video={liveVideo} />
    </section>
  );
}
