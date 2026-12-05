import type { NextConfig } from 'next';

const NODE_ENV = process.env.NODE_ENV ?? 'development';
const IS_TAURI_BUILD = process.env.TAURI_BUILD === '1';
const SITE_BASE_PATH = NODE_ENV === 'production' && !IS_TAURI_BUILD ? '/companion.hacker.news' : '';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },

  output: 'export',
  trailingSlash: true,
  // GitHub Pages project site lives under /companion.hacker.news/
  basePath: SITE_BASE_PATH,
  assetPrefix: SITE_BASE_PATH,
  images: { unoptimized: true },
};

export default nextConfig;
