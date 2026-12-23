import type { NextConfig } from 'next';
import { BASE_PATH } from './lib/site';
import { redirects } from './vercel.json';

// The public origin comes from NEXT_PUBLIC_SITE_URL and the base path from
// NEXT_PUBLIC_BASE_PATH (see lib/site.ts and .env.example). A production build
// without the origin would publish localhost canonical and sitemap URLs, so refuse.
// On Vercel the origin falls back to the project's production domain (dockingstation.co.in),
// so preview and production builds there need no extra setting. Previews still use the
// production origin for canonical URLs, which keeps search engines pointed at the real site.
if (!process.env.NEXT_PUBLIC_SITE_URL && process.env.VERCEL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.NEXT_PUBLIC_SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
}
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
if (process.env.NODE_ENV === 'production') {
  if (!siteUrl) {
    throw new Error(
      'NEXT_PUBLIC_SITE_URL is not set. Set it to the public origin, e.g. https://example.com, ' +
        'and NEXT_PUBLIC_BASE_PATH to the sub-path if any, e.g. /ds-website.',
    );
  }
  if (new URL(siteUrl).pathname.replace(/\/+$/, '')) {
    throw new Error('NEXT_PUBLIC_SITE_URL must be an origin with no path. Put the path in NEXT_PUBLIC_BASE_PATH.');
  }
}

// Old addresses live in vercel.json. A static export cannot use Next.js redirects, so they
// apply here in local dev only; scripts/write-redirects.mjs covers the exported site.
const isDev = process.env.NODE_ENV === 'development';

// On Vercel the site's own /api/send-mail function takes the enquiry forms.
// GitHub Pages has no functions, so staging builds leave this empty.
const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? (process.env.VERCEL ? '/api/send-mail' : '');

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_FORM_ENDPOINT: formEndpoint, NEXT_PUBLIC_SITE_URL: siteUrl ?? '' },
  ...(isDev
    ? { redirects: async () => redirects.map(({ source, destination }) => ({ source, destination, permanent: false })) }
    : { output: 'export' as const }),
  devIndicators: false,
  ...(BASE_PATH && { basePath: BASE_PATH }),
  allowedDevOrigins: ['192.168.29.220'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
