
import { getCachedMetadata as iTunesData } from './Itunes';
import { getCachedMetadata as deezerData } from './Deezer';
import { getCachedMetadata as lastFmData } from './LastFM';
import { IsEmpty } from './Utils';

const metadataCache = new Map();
const artworkCache = new Map();
const pendingMetadata = new Map();
const pendingArtwork = new Map();

const providers = [iTunesData, deezerData, lastFmData];

const NormalizeKey = (...values) =>
  values.map(value => String(value || '').toLowerCase().trim()).join('|');

export async function ResolveMetadata(artist, track, album) {
  if (IsEmpty(artist) || IsEmpty(track)) return null;

  const key = NormalizeKey(artist, track, album);

  if (metadataCache.has(key))
    return metadataCache.get(key);

  if (pendingMetadata.has(key))
    return pendingMetadata.get(key);

  const request = (async () => {
    const cleanReqTrack = track.toLowerCase().trim();
    const cleanReqArtist = artist.toLowerCase().trim();

    const promises = providers.map(async fetchMetadata => {
      try {
        const data = await fetchMetadata(artist, track, album);
        if (!data || !data.title || !data.artist) return null;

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
      metadataCache.set(key, null);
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

    metadataCache.set(key, metadata);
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

  if (artworkCache.has(key))
    return artworkCache.get(key);

  if (pendingArtwork.has(key))
    return pendingArtwork.get(key);

  const request = (async () => {
    const params = new URLSearchParams({
      artist,
      album: album || '',
      track
    });

    const response = await fetch(`/.netlify/functions/artwork?${params}`);

    if (!response.ok)
      return null;

    const data = await response.json();

    artworkCache.set(key, data);
    return data;
  })();

  pendingArtwork.set(key, request);

  try {
    return await request;
  } finally {
    pendingArtwork.delete(key);
  }
}
