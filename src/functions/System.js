import { GetAlbumCoverAnimated, ResolveMetadata } from './ResolveMetadata';
import { IsEmpty, GetURLParams, NormalizeMetadata } from './Utils';
import { io } from 'socket.io-client';

import appleMusicIcon from '../assets/images/apple-music-icon.svg';
import youtubeMusicIcon from '../assets/images/ytm-logo.png';
import spotifyIcon from '../assets/images/spotify-logo.png';

const params = GetURLParams();

const host = params?.get('host') || '127.0.0.1';
const port = params?.get('port') || 1997;

const baseURL = `http://${host}:${port}`;

const platforms = [{
  id: 'spotify',
  names: ['spotify', 'spotify.exe', 'spotify-desktop'],
  icon: spotifyIcon
}, {
  id: 'youtube-music',
  names: ['youtube-music', 'youtube-music.exe', 'ytmusic', 'yt-music'],
  icon: youtubeMusicIcon
}, {
  id: 'apple-music',
  names: ['apple-music', 'applemusic', 'itunes', 'itunes.exe'],
  icon: appleMusicIcon
}];

function NormalizeKey(value) {
  return String(value ?? '').trim().toLowerCase();
}

function DetectPlatform(source) {
  if (typeof source !== 'string' || !source.trim())
    return { id: 'unknown', icon: null };

  const normalized = source
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');

  const platform = platforms.find(item => item.names.includes(normalized));

  return platform
    ? { id: platform.id, icon: platform.icon }
    : { id: 'unknown', icon: null };
}

export function IsValidCover(url) {
  if (IsEmpty(url) || typeof url !== 'string')
    return false;

  const value = url.trim().toLowerCase();

  if (!value) return false;

  const invalidKeywords = [
    'placeholder',
    'default',
    'no_image',
    'nocover',
    'transparent',
    'blank',
    '2a96cbd8b46e442fc41c2b86b821562f'
  ];

  if (invalidKeywords.some(keyword => value.includes(keyword)))
    return false;

  return /^https?:\/\/.+/i.test(value);
}

function ParseBoolean(value) {
  if (typeof value === 'string')
    return ['true', '1', 'yes', 'playing'].includes(value.trim().toLowerCase());

  return value === true || value === 1;
}

function UpdatePlayerData(data) {
  if (!data || data.error) return null;

  const track = data.track;
  const source = data.source || 'unknown';

  if (!track) return null;

  const platform = DetectPlatform(source);
  const meta = NormalizeMetadata(track.artist, track.name);

  const title = meta?.track || track.title || track.name || '';
  const artist = meta?.artist || track.artist || '';

  const trackId = track.id != null
    ? `${source}|${track.id}`
    : `${NormalizeKey(source)}|${NormalizeKey(artist)}|${NormalizeKey(title)}`;

  const elapsed = Math.max(0, Number(data.progress) || 0);
  const total = Math.max(0, Number(track.duration) || 0);

  return {
    _id: trackId,
    source,
    platform: platform.id,
    isPlaying: ParseBoolean(data.is_playing),
    title,
    artist,
    album: track.album?.name || '',
    albumCover: IsValidCover(track.album?.image) ? track.album.image : null,
    albumAnimatedCover: null,
    duration: {
      elapsed,
      remaining: Math.max(0, total - elapsed),
      total
    }
  };
}

function GetData(debug = false) {
  try {
    const socket = io(baseURL, {
      transports: ['websocket'],
      autoConnect: false
    });

    socket?.on('connect', () => console.log('Connected to Ornidget Listener'));
    socket?.on('reconnect', attempt => console.log(`Successfully reconnected after ${attempt} attempts.`));
    socket?.on('disconnect', () => console.log('Disconnected from Ornidget Listener... Reconnecting...'));
    socket?.on('connect_error', err => console.error('Connection error:', err.message));
    socket?.on('reconnect_failed', () => console.error('Reconnect failed!'));
    socket?.on('reconnect_attempt', attempt => console.log(`Reconnect attempt #${attempt}`));

    if (debug)
      socket?.onAny((event, ...args) => console.debug(event, args));

    return socket;
  } catch (e) {
    console.error(e.message);
    return { error: JSON.stringify(e.message) };
  }
}

export default {
  id: 'universal',
  icon: null,

  connect({ onConnect, onDisconnect, onData, onIconChange }) {
    const socket = GetData();

    if (socket?.error) return;

    let activeTrackId = null;
    let metadataKey = null;
    let requestVersion = 0;
    let activePlatformIcon = null;
    let resolvedMetadata = null;

    const updatePlatformIcon = source => {
      const icon = DetectPlatform(source).icon;

      if (icon === activePlatformIcon) return;

      activePlatformIcon = icon;
      onIconChange?.(icon || '');
    };

    let clock = {
      elapsed: 0,
      total: 0,
      isPlaying: false,
      updatedAt: Date.now(),
      lastSecond: -1
    };

    const resetClock = () => {
      clock = {
        elapsed: 0,
        total: 0,
        isPlaying: false,
        updatedAt: Date.now(),
        lastSecond: -1
      };
    };

    const getElapsed = () => {
      if (!clock.isPlaying)
        return clock.elapsed;

      const elapsed = clock.elapsed +
        (Date.now() - clock.updatedAt) / 1000;

      return clock.total > 0
        ? Math.min(elapsed, clock.total)
        : elapsed;
    };

    const handleConnect = () => onConnect?.();
    const handleDisconnect = () => onDisconnect?.();

    const handleClock = () => {
      if (!clock.isPlaying || !activeTrackId) return;

      const elapsed = getElapsed();
      const second = Math.floor(elapsed);

      if (second === clock.lastSecond) return;

      clock.lastSecond = second;

      onData?.(current => {
        if (!current || current._id !== activeTrackId)
          return current;

        const total = clock.total;

        return {
          ...current,
          duration: {
            ...current.duration,
            elapsed: second,
            remaining: Math.max(0, total - second),
            total
          }
        };
      });

      if (clock.total > 0 && elapsed >= clock.total)
        clock.isPlaying = false;
    };

    const timer = setInterval(handleClock, 250);

    const handleStateUpdate = state => {
      const data = UpdatePlayerData(state);

      console.log('[Ornidget Debug]', {
        source: state?.source,
        trackId: state?.track?.id,
        title: state?.track?.name,
        artist: state?.track?.artist,
        album: state?.track?.album?.name,
        progress: state?.progress
      });

      if (data)
        updatePlatformIcon(data.source);

      if (!data) {
        if (state && !state.error && state.track === null) {
          updatePlatformIcon('unknown');

          if (activeTrackId !== null || metadataKey !== null) {
            activeTrackId = null;
            metadataKey = null;
            resolvedMetadata = null;
            requestVersion++;

            resetClock();

            onData?.(() => null);
          }
        }

        return;
      }

      const trackChanged = data._id !== activeTrackId;

      const nextMetadataKey = [
        data._id,
        data.title,
        data.artist,
        data.album
      ].map(NormalizeKey).join('|');

      const metadataChanged = nextMetadataKey !== metadataKey;

      if (trackChanged)
        activeTrackId = data._id;

      if (metadataChanged) {
        metadataKey = nextMetadataKey;
        resolvedMetadata = null;
        requestVersion++;
      }

      const version = requestVersion;
      const trackId = data._id;

      const stillCurrent = () =>
        activeTrackId === trackId &&
        requestVersion === version;

      const incomingElapsed = data.duration.elapsed;
      const estimatedElapsed = trackChanged
        ? incomingElapsed
        : getElapsed();

      const drift = incomingElapsed - estimatedElapsed;

      const elapsed = trackChanged || !data.isPlaying
        ? incomingElapsed
        : drift < -1.5 || drift > 2
          ? incomingElapsed
          : Math.max(incomingElapsed, estimatedElapsed);

      clock = {
        elapsed,
        total: data.duration.total,
        isPlaying: data.isPlaying,
        updatedAt: Date.now(),
        lastSecond: Math.floor(elapsed)
      };

      data.duration = {
        elapsed: Math.floor(elapsed),
        remaining: Math.max(0, data.duration.total - Math.floor(elapsed)),
        total: data.duration.total
      };

      if (data.duration.total > 0 && elapsed >= data.duration.total)
        clock.isPlaying = false;

      const displayData = resolvedMetadata
        ? { ...data, ...resolvedMetadata }
        : data;

      onData?.(current => {
        if (!stillCurrent()) return current;

        const isNewTrack = current?._id !== trackId;

        const currentCover = IsValidCover(current?.albumCover)
          ? current.albumCover
          : null;

        const next = {
          ...current,
          ...displayData,
          albumCover: IsValidCover(displayData.albumCover)
            ? displayData.albumCover
            : (isNewTrack ? null : currentCover),
          albumAnimatedCover: trackChanged || metadataChanged
            ? null
            : current?.albumAnimatedCover
        };

        const sameMetadata =
          current?._id === next?._id &&
          current?.source === next?.source &&
          current?.platform === next?.platform &&
          current?.title === next?.title &&
          current?.artist === next?.artist &&
          current?.album === next?.album &&
          current?.albumCover === next?.albumCover &&
          current?.albumAnimatedCover === next?.albumAnimatedCover;

        const samePlaybackState =
          current?.isPlaying === next?.isPlaying &&
          current?.duration?.elapsed === next?.duration?.elapsed &&
          current?.duration?.remaining === next?.duration?.remaining &&
          current?.duration?.total === next?.duration?.total;

        return sameMetadata && samePlaybackState
          ? current
          : next;
      });

      if (!metadataChanged) return;

      const applyMetadata = update => {
        if (!stillCurrent()) return;

        resolvedMetadata = {
          ...resolvedMetadata,
          ...update
        };

        onData?.(current => {
          if (!stillCurrent() || current?._id !== trackId)
            return current;

          const next = { ...current, ...update };

          const unchanged =
            current?.title === next.title &&
            current?.artist === next.artist &&
            current?.album === next.album &&
            current?.albumCover === next.albumCover &&
            current?.albumAnimatedCover === next.albumAnimatedCover;

          return unchanged ? current : next;
        });
      };

      Promise.resolve()
        .then(() => ResolveMetadata(data.artist, data.title, data.album))
        .then(metadata => {
          if (!metadata || !stillCurrent()) return;

          const update = {
            title: metadata.title || data.title,
            artist: metadata.artist || data.artist,
            album: metadata.album || data.album
          };

          if (IsValidCover(metadata.albumCover))
            update.albumCover = metadata.albumCover;

          applyMetadata(update);
        })
        .catch(error => {
          console.error('Metadata resolution error:', error);
        });

      Promise.resolve()
        .then(() => GetAlbumCoverAnimated(
          data.title,
          data.artist,
          data.album
        ))
        .then(response => {
          if (!response?.animated || !stillCurrent())
            return;

          applyMetadata({
            albumAnimatedCover: response.animated
          });
        })
        .catch(error => {
          console.error('Animated cover resolution error:', error);
        });
    };

    socket?.on('connect', handleConnect);
    socket?.on('disconnect', handleDisconnect);
    socket?.on('state-update', handleStateUpdate);
    socket?.connect();

    return () => {
      socket?.off('connect', handleConnect);
      socket?.off('disconnect', handleDisconnect);
      socket?.off('state-update', handleStateUpdate);

      clearInterval(timer);

      activeTrackId = null;
      metadataKey = null;
      resolvedMetadata = null;
      requestVersion++;

      clock.isPlaying = false;

      if (socket?.connected)
        socket.disconnect();
    };
  }
}
