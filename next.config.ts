import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/ds-website',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
