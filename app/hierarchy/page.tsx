import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import HierarchyClient from './HierarchyClient';

export const metadata: Metadata = pageMetadata({
  title: 'Why It Fails — Road Hierarchy',
  description:
    'Metro Manila allocates its roads in reverse: private cars take most of the road while buses and rail, the highest-capacity modes, get whatever remains.',
  path: '/hierarchy',
});

export default function HierarchyPage() {
  return <HierarchyClient />;
}
