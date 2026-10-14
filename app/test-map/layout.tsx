import type { Metadata } from 'next';

// Personal editing tools — keep them out of search results even if a link leaks
export const metadata: Metadata = {
  title: 'Editor',
  robots: { index: false, follow: false },
};

export default function TestMapLayout({ children }: { children: React.ReactNode }) {
  return children;
}
