
import { getCachedMetadata as iTunesData } from './Itunes';
import { getCachedMetadata as deezerData } from './Deezer';
import { getCachedMetadata as lastFmData } from './LastFM';
import { IsEmpty } from './Utils';

const metadataCache = new Map();
const artworkCache = new Map();
const pendingMetadata = new Map();
const pendingArtwork = new Map();

const CACHE_TTL = 5 * 60 * 1000;
const NEGATIVE_CACHE_TTL = 30 * 1000;
const ARTWORK_CACHE_TTL = 10 * 60 * 1000;
const MAX_CACHE_SIZE = 300;

const providers = [iTunesData, deezerData, lastFmData];

function NormalizeKey(...values) {
  return values
    .map(value => String(value ?? '').normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' '))
    .join('|');
}

function GetCache(cache, key) {
  const entry = cache.get(key);

  if (!entry) return { found: false, value: null };

  if (entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return { found: false, value: null };
  }

  cache.delete(key);
  cache.set(key, entry);

  return { found: true, value: entry.value };
}

function SetCache(cache, key, value, ttl) {
  cache.delete(key);
  cache.set(key, {
    value,
    expiresAt: Date.now() + ttl
  });

  while (cache.size > MAX_CACHE_SIZE) {
    cache.delete(cache.keys().next().value);
  }
}

export async function ResolveMetadata(artist, track, album) {
  if (IsEmpty(artist) || IsEmpty(track)) return null;

  const key = NormalizeKey(artist, track, album);
  const cached = GetCache(metadataCache, key);

  if (cached.found) return cached.value;

  if (pendingMetadata.has(key))
    return pendingMetadata.get(key);

  const request = (async () => {
    const cleanReqTrack = track.toLowerCase().trim();
    const cleanReqArtist = artist.toLowerCase().trim();

    const promises = providers.map(async fetchMetadata => {
      try {
        const data = await fetchMetadata(artist, track, album);

        if (!data || !data.title || !data.artist)
          return null;

        const resTrack = data.title.toLowerCase().trim();
        const resArtist = data.artist.toLowerCase().trim();

        let score = 0;

        if (resTrack.includes(cleanReqTrack) || cleanReqTrack.includes(resTrack))
          score += 5;

        if (resArtist.includes(cleanReqArtist) || cleanReqArtist.includes(resArtist))
          score += 4;

        if (score < 5) return null;

        return { ...data, score };
      } catch {
        return null;
      }
    });

    const results = await Promise.all(promises);
    const validResults = results.filter(Boolean);

    if (validResults.length <= 0) {
      SetCache(metadataCache, key, null, NEGATIVE_CACHE_TTL);
      return null;
    }

    validResults.sort((a, b) => b.score - a.score);

    const bestMatch = validResults[0];

    const metadata = {
      title: bestMatch.title,
      artist: bestMatch.artist,
      album: bestMatch.album,
      albumCover: bestMatch.albumCover
    };

    SetCache(metadataCache, key, metadata, CACHE_TTL);

    return metadata;
  })();

  pendingMetadata.set(key, request);

  try {
    return await request;
  } finally {
    pendingMetadata.delete(key);
  }
}

export async function GetAlbumCoverAnimated(track, artist, album) {
  if (IsEmpty(track) || IsEmpty(artist))
    return null;

  const key = NormalizeKey(artist, track, album);
  const cached = GetCache(artworkCache, key);

  if (cached.found) return cached.value;

  if (pendingArtwork.has(key))
    return pendingArtwork.get(key);

  const request = (async () => {
    try {
      const params = new URLSearchParams({
        artist,
        album: album || '',
        track
      });

      const response = await fetch(
        `/.netlify/functions/artwork?${params}`
      );

      if (!response.ok) {
        SetCache(artworkCache, key, null, NEGATIVE_CACHE_TTL);
        return null;
      }

      const data = await response.json();

      SetCache(artworkCache, key, data, ARTWORK_CACHE_TTL);

      return data;
    } catch {
      SetCache(artworkCache, key, null, NEGATIVE_CACHE_TTL);
      return null;
    }
  })();

  pendingArtwork.set(key, request);

  try {
    return await request;
  } finally {
    pendingArtwork.delete(key);
  }
}
