import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  devIndicators: false,
  basePath: '/ds-website',
  allowedDevOrigins: ['192.168.29.220'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
