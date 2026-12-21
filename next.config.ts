import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  
  serverExternalPackages: ['undici'],
  trailingSlash: true, // friendlier for static hosts (Netlify, Cloudflare Pages, GitHub Pages)
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
