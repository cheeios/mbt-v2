import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== 'production';

const ContentSecurityPolicy = [
  "default-src 'self'",
  // React dev mode needs 'unsafe-eval' for stack traces; never used in production builds
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://basemaps.cartocdn.com https://*.basemaps.cartocdn.com https://router.project-osrm.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: ContentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

// Pages themselves need no config here — every route is built from static imports
// (data/*.ts, data/routes/*.json) with zero server-side fetches, so Next.js already
// fully static-renders and long-caches the HTML/RSC output by default. The one real
// caching gap is /public: unlike /_next/static (content-hashed, auto-immutable),
// files served from /public keep their filename across edits, so Next.js can't safely
// assume they're immutable — it sends no strong Cache-Control for them out of the box.
// Split by how each file actually changes:
//  - Pinned/versioned assets (the maplibre vendor bundles, favicons,
//    the Next.js template icons) are never edited in place — a new version gets a new
//    filename — so a year-long immutable cache is safe.
//  - The transit map art (metro-manila-brt-map-mbt.svg/.png, the visual map, the share card) gets redrawn and
//    re-saved under the same filename as the map is iterated on, so it gets a short
//    cache with background revalidation instead — real caching benefit without risking
//    a stale map surviving a same-URL update for a year.
const immutableAssets =
  'maplibre-gl-shared\\.mjs|maplibre-gl-worker\\.mjs|' +
  'favicon\\.ico|favicon-16x16\\.png|favicon-32x32\\.png|favicon-96x96\\.png|favicon-180x180\\.png|favicon-192x192\\.png|favicon-512x512\\.png|' +
  'og-image\\.png|file\\.svg|globe\\.svg|next\\.svg|vercel\\.svg|window\\.svg';

const revalidatedAssets =
  'metro-manila-brt-map-mbt\\.svg|metro-manila-brt-map-mbt\\.png|Transit_Map-og\\.png|metro-manila-brt-visual-map-mbt\\.svg';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The map PNG was renamed to a descriptive filename for image search; the old URL
      // was already submitted in the sitemap, so point it at the new one permanently
      { source: '/Transit_Map.png', destination: '/metro-manila-brt-map-mbt.png', permanent: true },
      // Same for the SVG — the file's own name is what downloads get (Vercel's
      // Content-Disposition filename overrides the <a download> attribute)
      { source: '/Transit_Map.svg', destination: '/metro-manila-brt-map-mbt.svg', permanent: true },
      { source: '/EmptyTransit_Map.svg', destination: '/metro-manila-brt-visual-map-mbt.svg', permanent: true },
      { source: '/visual-map.svg', destination: '/metro-manila-brt-visual-map-mbt.svg', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        source: `/:file(${immutableAssets})`,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: `/:file(${revalidatedAssets})`,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' }],
      },
    ];
  },
};

export default nextConfig;
