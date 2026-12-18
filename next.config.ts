import type { NextConfig } from 'next';
import { BASE_PATH } from './lib/site';

// The public address comes from NEXT_PUBLIC_SITE_URL (see lib/site.ts and
// .env.example). A production build without it would publish canonical and
// sitemap URLs for localhost, so refuse to build.
if (process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_SITE_URL) {
  throw new Error(
    'NEXT_PUBLIC_SITE_URL is not set. Set it to the public address of the site, e.g. ' +
      'NEXT_PUBLIC_SITE_URL=https://example.com or https://user.github.io/ds-website',
  );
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
