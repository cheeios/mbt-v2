import type { Metadata } from 'next';
import TestMap from '@/components/TestMap';

export const metadata: Metadata = {
  title: 'Network Map | MBT Manila Busway Transit',
  description:
    'Interactive geographic map of the proposed MBT network against real Metro Manila streets — BRT main, feeder, and tertiary lines, existing rail (LRT/MRT/NSCR), and commercial/residential density context.',
  openGraph: {
    url: 'https://mbt.ph/network/',
    title: 'MBT Network Map | Manila Busway Transit',
    description:
      'Interactive geographic map of the proposed MBT network against real Metro Manila streets — BRT main, feeder, and tertiary lines, existing rail (LRT/MRT/NSCR), and commercial/residential density context.',
  },
};

export default function NetworkMapPage() {
  return (
    <div
      style={{
        height: 'calc(100dvh - var(--nav-h))',
        marginTop: 'var(--nav-h)',
      }}
    >
      <TestMap />
    </div>
  );
}
