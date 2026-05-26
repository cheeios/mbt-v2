import type { Metadata } from 'next';
import RoutesClient from './RoutesClient';

export const metadata: Metadata = {
  title: 'Routes | MBT Manila Busway Transit System Overview',
  description:
    'Explore the proposed MBT route network for Metro Manila, including main lines, feeder routes, and interchange connections.',
  openGraph: {
    url: 'https://mbt.ph/routes/',
    title: 'MBT Routes | Manila Busway Transit System Overview',
    description:
      'Explore the proposed MBT route network for Metro Manila, including main lines, feeder routes, and interchange connections.',
  },
};

export default function RoutesPage() {
  return <RoutesClient />;
}
