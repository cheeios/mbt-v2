import type { MetadataRoute } from 'next';
import { LINES } from '@/data/lines';
import { SITE_URL, MAP_IMAGE, DEFAULT_OG_IMAGE } from '@/lib/seo';

// Public pages only — /test-map and /api are excluded (see robots.ts)
const PAGES: { path: string; priority: number; images?: string[] }[] = [
  { path: '', priority: 1, images: [DEFAULT_OG_IMAGE.url] },
  // Listing the PNG here is what lets Google Images index the map: the /map
  // viewer draws its SVG client-side, which image search won't pick up on its own.
  { path: '/map', priority: 0.9, images: [MAP_IMAGE.png, MAP_IMAGE.svg] },
  { path: '/network', priority: 0.9 },
  { path: '/proposal', priority: 0.9 },
  { path: '/lines', priority: 0.8 },
  { path: '/routes', priority: 0.8 },
  { path: '/problem', priority: 0.7 },
  { path: '/hierarchy', priority: 0.7 },
  { path: '/ltfrb', priority: 0.7 },
  { path: '/why', priority: 0.7 },
  { path: '/edsa', priority: 0.7 },
  { path: '/simulation', priority: 0.6 },
  { path: '/gateways', priority: 0.7 },
  { path: '/jeepney', priority: 0.7 },
  { path: '/transparency', priority: 0.6 },
  { path: '/discussion', priority: 0.5 },
  { path: '/about', priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map(({ path, priority, images }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: 'monthly' as const,
      priority,
      ...(images && { images: images.map((src) => `${SITE_URL}${src}`) }),
    })),
    ...LINES.map((line) => ({
      url: `${SITE_URL}/routes/${line.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
