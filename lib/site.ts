// One place for where the site is served from.
//
// NEXT_PUBLIC_SITE_URL is the public address of the site's home page,
// including any sub-path, for example:
//   https://your-domain.example                       (production, served at the root)
//   https://<user>.github.io/ds-website               (GitHub Pages staging)
// The base path (used for every internal link and asset) is taken from its
// path, so canonical URLs, the sitemap and served URLs can never disagree.
//
// SITE_NOINDEX=true marks a build as staging: every page gets
// <meta name="robots" content="noindex, nofollow"> and robots.txt drops the sitemap.

// Local dev keeps the /ds-website path the site has always used, so existing
// bookmarks like http://localhost:3000/ds-website keep working.
const DEV_SITE_URL = 'http://localhost:3000/ds-website';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || DEV_SITE_URL).replace(/\/+$/, '');

export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

export const SITE_NOINDEX = process.env.SITE_NOINDEX === 'true';

/** Absolute public URL for a site path such as '/' or '/services'. */
export function absoluteUrl(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean === '/' ? '/' : clean}`;
}

/** Site path with the base path added, for raw <img src> and <a href> that bypass next/link. */
export function sitePath(path: string): string {
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}
