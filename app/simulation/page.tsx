import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import TrafficSim from '@/components/TrafficSim';

export const metadata: Metadata = pageMetadata({
  title: 'Metro Manila Traffic Simulation — EDSA, NLEX, Skyway, SLEX',
  description:
    'Watch a modelled day of Metro Manila traffic hour by hour on EDSA, the 7 MBT corridors, NLEX, Skyway and SLEX — and how many people one bus lane or rail line could move instead.',
  path: '/simulation',
  ogTitle: 'Metro Manila Traffic, Hour by Hour | Manila Busway Transit',
  ogDescription:
    'A modelled day of traffic on EDSA and the MBT corridors, with the rail lines alongside. Press play and watch rush hour build.',
  image: {
    url: '/simulation-og.png',
    width: 1200,
    height: 630,
    alt: 'Modelled Metro Manila traffic at 17:30: EDSA red in the evening rush, with MRT-3 running down its middle',
  },
});

export default function SimulationPage() {
  return (
    <>
      {/* The map is canvas — give crawlers and screen readers a text equivalent */}
      <div className="sr-only">
        <p>
          A modelled simulation of traffic speeds on EDSA, NLEX, Skyway and SLEX from 1:00 to 24:00, shown on a map with each
          direction coloured from free flow to standstill. The rail lines (LRT-1, LRT-2 and MRT-3, plus MRT-7, the
          Metro Manila Subway and the North–South Commuter Railway under construction) are shown for comparison.
          The data is illustrative, not measured. A table of hourly speeds and trip times is available below the
          chart.
        </p>
        <p>
          See why <Link href="/edsa">the EDSA Busway works</Link>.
        </p>
      </div>
      {/* TrafficSim reads ?road=&t=&day= from the URL, so it renders on the client. */}
      <Suspense fallback={<div style={{ height: 'calc(100vh - var(--nav-h))' }} aria-hidden />}>
        <TrafficSim />
      </Suspense>
    </>
  );
}
