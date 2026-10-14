import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import TestMap from '@/components/TestMap';

export const metadata: Metadata = pageMetadata({
  title: 'Metro Manila BRT Network Map',
  description:
    'Interactive map of the proposed Metro Manila BRT network on real streets — MBT main, feeder and tertiary bus lines alongside the LRT, MRT and NSCR.',
  path: '/network',
  ogTitle: 'MBT Network Map | Manila Busway Transit',
});

export default function NetworkMapPage() {
  return (
    <div
      style={{
        height: 'calc(100dvh - var(--nav-h))',
        marginTop: 'var(--nav-h)',
      }}
    >
      {/* The map itself is canvas — give crawlers and screen readers a text equivalent */}
      <div className="sr-only">
        <h1>Metro Manila BRT Network Map</h1>
        <p>
          Interactive map of the proposed Manila Busway Transit (MBT) bus rapid transit network on
          real Metro Manila streets: the 7 BRT main lines — including the EDSA Busway corridor —
          plus feeder and tertiary bus routes, the existing LRT, MRT and NSCR rail lines, and
          commercial and residential density.
        </p>
        <p>
          See the <Link href="/map">schematic transit map</Link> or browse{' '}
          <Link href="/routes">every BRT route</Link>.
        </p>
      </div>
      <TestMap />
    </div>
  );
}
