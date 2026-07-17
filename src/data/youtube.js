import { SOCIAL_BY_ID } from './social';

/** @see https://www.youtube.com/@thelastwordwithmanoranjana */
export const YOUTUBE_CHANNEL = {
  handle: 'thelastwordwithmanoranjana',
  channelId: 'UCATq1vTyyitOhKYwXFQQtRg',
  name: SOCIAL_BY_ID.youtube.handle,
  url: SOCIAL_BY_ID.youtube.url,
  series: 'The Last Word',
};

/** Uploads playlist — only videos published on this channel. */
export const YOUTUBE_UPLOADS_PLAYLIST_ID = YOUTUBE_CHANNEL.channelId.replace(/^UC/, 'UU');

export function getChannelVideosUrl() {
  return `${YOUTUBE_CHANNEL.url}/videos`;
}

export function getChannelShortsUrl() {
  return `${YOUTUBE_CHANNEL.url}/shorts`;
}

export function getChannelPlaylistEmbedUrl(
  playlistId = YOUTUBE_UPLOADS_PLAYLIST_ID,
  { autoplay = true, mute = true } = {},
) {
  const params = new URLSearchParams({
    list: playlistId,
    autoplay: autoplay ? '1' : '0',
    mute: mute ? '1' : '0',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    loop: '1',
    playlist: playlistId,
  });
  return `https://www.youtube-nocookie.com/embed/videoseries?${params}`;
}

export function getYouTubeWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function getYouTubeEmbedUrl(videoId, { autoplay = false, mute = true, loop = false } = {}) {
  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    mute: mute ? '1' : '0',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    controls: '0',
  });
  if (loop) {
    params.set('loop', '1');
    params.set('playlist', videoId);
  }
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
}
