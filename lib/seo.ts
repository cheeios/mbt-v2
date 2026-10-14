import type { Metadata } from 'next';

export const SITE_URL = 'https://mbt.ph';
export const SITE_NAME = 'Manila Busway Transit';
export const AUTHOR = 'Carlo Corcuera';

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'MBT — Manila Busway Transit. Connecting every Juan, wherever in Metro Manila.',
};

export const MAP_IMAGE = {
  // Descriptive filename — Google Images reads it as a ranking signal
  png: '/metro-manila-brt-map-mbt.png',
  svg: '/metro-manila-brt-map-mbt.svg',
  // Label-free version of the same network — home hero art, home network section, /proposal
  visual: '/metro-manila-brt-visual-map-mbt.svg',
  og: {
    url: '/Transit_Map-og.png',
    width: 1200,
    height: 630,
    alt: 'MBT transit map — 7 proposed BRT lines across Metro Manila',
  },
};

type OgImage = { url: string; width?: number; height?: number; alt?: string };

type PageSeo = {
  /** Page title — the root layout appends "| MBT Manila Busway Transit" */
  title: string;
  description: string;
  /** Route path with leading slash and no trailing slash, e.g. '/map' */
  path: string;
  /** Shorter/punchier copy for share cards; defaults to title/description */
  ogTitle?: string;
  ogDescription?: string;
  image?: OgImage;
};

// Next.js merges metadata shallowly, so a page that sets `openGraph` drops every
// openGraph field from the root layout (image, siteName, locale…). Build the full
// object per page instead, and give each page its own canonical URL.
export function pageMetadata({ title, description, path, ogTitle, ogDescription, image }: PageSeo): Metadata {
  const img = image ?? DEFAULT_OG_IMAGE;
  const shareTitle = ogTitle ?? `${title} | MBT`;
  const shareDescription = ogDescription ?? description;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title: shareTitle,
      description: shareDescription,
      siteName: SITE_NAME,
      locale: 'en_PH',
      images: [img],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description: shareDescription,
      images: [{ url: img.url, alt: img.alt }],
      creator: '@carloicorcuera',
    },
  };
}

/** Serialises JSON-LD for a <script> tag, escaping `<` so the payload can't close the tag. */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
