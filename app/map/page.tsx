import type { Metadata } from 'next';
import TransitMapViewer from '@/components/TransitMapViewer';

export const metadata: Metadata = {
  title: 'Transit Map | MBT Manila Busway Transit',
  description:
    'Interactive transit map of the proposed MBT network — 7 BRT corridors and 73+ feeder routes across Metro Manila.',
  openGraph: {
    url: 'https://mbt.ph/map/',
    title: 'MBT Transit Map | Manila Busway Transit',
    description:
      'Interactive transit map of the proposed MBT network — 7 BRT corridors and 73+ feeder routes across Metro Manila.',
  },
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
        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
          }}
        >
          Transit Map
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
          href="/TransitMap_MBT.pdf"
          download="MBT-Transit-Map.pdf"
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
          Download PDF
        </a>
      </div>

      {/* Full-height viewer */}
      <div style={{ flex: 1, minHeight: 0 }}>
        <TransitMapViewer />
      </div>
    </div>
  );
}
