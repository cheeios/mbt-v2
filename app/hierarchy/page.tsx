import type { Metadata } from 'next';
import HierarchyClient from './HierarchyClient';

export const metadata: Metadata = {
  title: 'Why It Fails — The Transportation Hierarchy',
  description:
    'Metro Manila allocates its roads in reverse. Private vehicles occupy the vast majority of road width while rail and bus — the highest-capacity modes — are squeezed into what remains.',
};

export default function HierarchyPage() {
  return <HierarchyClient />;
}
