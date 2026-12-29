const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtu.be',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com'
]);

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

/**
 * Safely extracts an 11-character YouTube video ID from official YouTube URLs.
 * Supports watch?v=, youtu.be/, shorts/, embed/, and live/ links.
 * Rejects non-YouTube domains and unsafe protocols.
 */
export function extractYouTubeVideoId(input?: string | null): string | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Allow direct 11-char video ID if pasted cleanly
  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  let candidateUrl = trimmed;
  if (!/^https?:\/\//i.test(candidateUrl)) {
    // Only prepend https:// if it looks like a YouTube domain
    if (/^(www\.|m\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)\//i.test(candidateUrl)) {
      candidateUrl = `https://${candidateUrl}`;
    } else {
      return null;
    }
  }

  try {
    const parsed = new URL(candidateUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }

    const host = parsed.hostname.toLowerCase();
    if (!ALLOWED_YOUTUBE_HOSTS.has(host)) {
      return null;
    }

    let videoId: string | null = null;
    const segments = parsed.pathname.split('/').filter(Boolean);

    if (host === 'youtu.be' || host === 'www.youtu.be') {
      videoId = segments[0] || null;
    } else if (parsed.pathname === '/watch') {
      videoId = parsed.searchParams.get('v');
    } else if (segments.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(segments[0])) {
      videoId = segments[1];
    }

    if (videoId && YOUTUBE_ID_REGEX.test(videoId)) {
      return videoId;
    }
    return null;
  } catch {
    return null;
  }
}

export function getYouTubeEmbedUrl(input?: string | null, autoplay = false): string | null {
  const videoId = extractYouTubeVideoId(input);
  if (!videoId) return null;
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1'
  });
  if (autoplay) {
    params.set('autoplay', '1');
  }
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

export function getYouTubeThumbnailUrl(input?: string | null): string | null {
  const videoId = extractYouTubeVideoId(input);
  if (!videoId) return null;
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function normalizeYouTubeUrl(input?: string | null): string {
  const videoId = extractYouTubeVideoId(input);
  if (!videoId) return '';
  return `https://www.youtube.com/watch?v=${videoId}`;
}
