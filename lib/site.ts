// One place for where the site is served from.
//
// NEXT_PUBLIC_SITE_URL   public origin only, no path, e.g.
//                          https://your-domain.example      (production)
//                          https://<user>.github.io         (GitHub Pages staging)
// NEXT_PUBLIC_BASE_PATH  path the site is served under:
//                          empty for root production, /ds-website for GitHub Pages staging.
//                          Used by next.config.ts (basePath) and every path helper below.
// SITE_NOINDEX=true      staging build: every page gets <meta name="robots" content="noindex, nofollow">
//                          and robots.txt drops the sitemap. Leave unset for production.
//
// Canonical, og:url, sitemap, robots.txt and JSON-LD URLs are all SITE_URL + BASE_PATH + page path,
// so they always match the served URL.

const isDev = process.env.NODE_ENV === 'development';

export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

// Local dev keeps the /ds-website path the site has always used, so
// http://localhost:3000/ds-website keeps working. A build defaults to the root.
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (isDev ? '/ds-website' : '');
export const BASE_PATH = rawBasePath ? `/${rawBasePath.replace(/^\/+|\/+$/g, '')}` : '';

/** Public address of the home page, without a trailing slash. */
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

export const SITE_NOINDEX = process.env.SITE_NOINDEX === 'true';

/** Absolute public URL for a site path such as '/' or '/services'.
 * The home page of a root site is the bare origin, matching what Next.js emits for its canonical. */
export function absoluteUrl(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/' && !BASE_PATH) return SITE_ORIGIN;
  return `${SITE_URL}${clean}`;
}

/** Site path with the base path added, for raw <img src> and <a href> that bypass next/link. */
export function sitePath(path: string): string {
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}
