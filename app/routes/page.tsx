import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import RoutesClient from './RoutesClient';

export const metadata: Metadata = pageMetadata({
  title: 'BRT Routes & Feeder Network',
  description:
    'Every proposed MBT route — 7 BRT main lines, feeder and tertiary bus routes, and interchanges with the EDSA Busway, LRT and MRT across Metro Manila.',
  path: '/routes',
  ogTitle: 'MBT Routes | Manila Busway Transit System Overview',
});

export default function RoutesPage() {
  return <RoutesClient />;
}
