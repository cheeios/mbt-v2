import type { Metadata } from 'next';
import { pageMetadata, jsonLd, MAP_IMAGE, SITE_URL, SITE_NAME, AUTHOR } from '@/lib/seo';
import Link from 'next/link';
import { LINES } from '@/data/lines';
import TransitMapViewer from '@/components/TransitMapViewer';

export const metadata: Metadata = pageMetadata({
  title: 'Metro Manila BRT Map',
  description:
    'Transit map of the proposed MBT network — 7 BRT lines, including the EDSA Busway, and 73+ feeder routes across Metro Manila, with LRT and MRT interchanges.',
  path: '/map',
  ogTitle: 'MBT Transit Map | Manila Busway Transit',
  image: MAP_IMAGE.og,
});

const MAP_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  name: 'MBT Transit Map — Manila Busway Transit',
  description:
    'Schematic transit map of the proposed Manila Busway Transit (MBT) network: 7 BRT lines across Metro Manila with interchanges to the existing LRT-1, LRT-2, MRT-3 and MRT-7.',
  contentUrl: `${SITE_URL}${MAP_IMAGE.png}`,
  thumbnailUrl: `${SITE_URL}${MAP_IMAGE.og.url}`,
  url: `${SITE_URL}/map`,
  encodingFormat: 'image/png',
  width: 2400,
  height: 2510,
  creator: { '@type': 'Person', name: AUTHOR },
  creditText: `${AUTHOR} / ${SITE_NAME}`,
  copyrightNotice: `© ${AUTHOR}`,
};

export default function MapPage() {
  return (
    <div
      style={{
        height: 'calc(100dvh - var(--nav-h))',
        marginTop: 'var(--nav-h)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(MAP_JSON_LD)} />

      {/* Header bar */}
      <div
        style={{
          padding: '12px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          flexShrink: 0,
          background: 'var(--bg)',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 10,
              fontWeight: 'inherit',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--ink3)',
            }}
          >
            MBT Transit Map
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: 12, lineHeight: 1.35, color: 'var(--ink2)' }}>
            Proposed Metro Manila BRT network — 7 lines, 73+ feeder routes
          </p>
        </div>
        <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        <div
          className="hidden md:block"
          style={{
            fontSize: 10,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
          }}
        >
          Scroll or pinch to zoom · Drag to pan
        </div>
        <div
          className="md:hidden"
          style={{
            fontSize: 10,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
          }}
        >
          Pinch · Drag
        </div>
        <a
          href="/Transit_Map.svg"
          download="MBT-Transit-Map.svg"
          style={{
            fontSize: 10,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
            padding: '5px 12px',
            border: '1px solid var(--border)',
            borderRadius: 2,
            whiteSpace: 'nowrap',
          }}
        >
          Download SVG
        </a>
      </div>

      {/* Full-height viewer */}
      <figure style={{ flex: 1, minHeight: 0, margin: 0 }}>
        <TransitMapViewer />
        {/* Text equivalent of the map for screen readers and search engines */}
        <figcaption className="sr-only">
          <p>
            Schematic transit map of the proposed Manila Busway Transit (MBT) network for Metro
            Manila, with interchanges to the existing LRT-1, LRT-2, MRT-3 and MRT-7 rail lines.
          </p>
          <ul>
            {LINES.map((line) => (
              <li key={line.slug}>
                <Link href={`/routes/${line.slug}`}>
                  L{line.id} {line.name}
                </Link>
                : {line.from} to {line.to}
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </div>
  );
}
