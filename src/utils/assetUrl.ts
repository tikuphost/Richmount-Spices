/// <reference types="vite/client" />

/**
 * Resolves static asset URLs (e.g. `/images/...` or `/assets/aistudio/...`)
 * so they load reliably on root hosting (Hostinger / AI Studio) AND
 * subpath hosting (GitHub Pages `https://<user>.github.io/<repo>/`).
 */
export function withBasePath(url?: string | null): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  // Keep absolute URLs, data URIs, and blob URLs untouched
  if (/^(https?:|data:|blob:|mailto:|tel:)/i.test(trimmed)) {
    return trimmed;
  }

  const base = (import.meta.env.BASE_URL || '/').trim();
  // On relative './' builds, convert leading-slash local paths to './...' so they resolve inside subpath repos (e.g. GitHub Pages)
  if (base === './') {
    if (trimmed.startsWith('./') || trimmed.startsWith('../')) {
      return trimmed;
    }
    return `./${trimmed.replace(/^\/+/, '')}`;
  }

  // On root '/' builds, return leading-slash path as-is
  if (!base || base === '/') {
    return trimmed;
  }

  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  // Avoid double-prefixing if already prefixed
  if (trimmed.startsWith(normalizedBase)) {
    return trimmed;
  }

  const cleanRel = trimmed.replace(/^\/+/, '');
  return `${normalizedBase}${cleanRel}`;
}
