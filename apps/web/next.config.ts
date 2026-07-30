import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ['@veloura/ui', '@veloura/types', '@veloura/utils']
};

export default nextConfig;
