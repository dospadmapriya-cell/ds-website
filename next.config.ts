import type { NextConfig } from 'next';
import { BASE_PATH } from './lib/site';

// The public origin comes from NEXT_PUBLIC_SITE_URL and the base path from
// NEXT_PUBLIC_BASE_PATH (see lib/site.ts and .env.example). A production build
// without the origin would publish localhost canonical and sitemap URLs, so refuse.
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

const nextConfig: NextConfig = {
  output: 'export',
  devIndicators: false,
  ...(BASE_PATH && { basePath: BASE_PATH }),
  allowedDevOrigins: ['192.168.29.220'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
