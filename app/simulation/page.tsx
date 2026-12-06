import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import TrafficSim from '@/components/TrafficSim';

export const metadata: Metadata = pageMetadata({
  title: 'Metro Manila Traffic Simulation — EDSA, NLEX, Skyway, SLEX',
  description:
    'Watch a day of Metro Manila traffic hour by hour — a modelled time-lapse of speeds on EDSA, NLEX, Skyway and SLEX, southbound and northbound.',
  path: '/simulation',
  ogTitle: 'Metro Manila Traffic Simulation | Manila Busway Transit',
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
      <TrafficSim />
    </>
  );
}
