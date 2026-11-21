import path from 'node:path';
import type { NextConfig } from 'next';

/**
 * Two deploy targets from one codebase:
 * - Vercel (default): server action for the contact form, ISR for GitHub data, headers.
 * - GitHub Pages (GITHUB_PAGES=true): static export under NEXT_PUBLIC_BASE_PATH; the contact
 *   form falls back to mailto and GitHub data refreshes via a scheduled rebuild.
 */
const isPages = process.env.GITHUB_PAGES === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
  ...(isPages
    ? {
        output: 'export',
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
        webpack: (config, { webpack }) => {
          // No server on static hosting: swap the contact server action for a mailto stand-in.
          config.plugins.push(
            new webpack.NormalModuleReplacementPlugin(
              /app[\\/]actions[\\/]contact(\.ts)?$/,
              path.resolve(process.cwd(), 'lib/contactStatic.ts'),
            ),
          );
          return config;
        },
      }
    : {
        async headers() {
          return [{ source: '/(.*)', headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
