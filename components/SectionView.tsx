'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@vercel/analytics';

// Wrap any <section> with this to learn whether visitors actually scroll to it — fires
// one 'section_view' event (via the @vercel/analytics track() already used for page
// views in app/layout.tsx) the first time at least half of it enters the viewport, then
// disconnects. Purely additive: renders its children in a plain div, no layout impact.
export default function SectionView({ id, children }: { id: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const firedRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el || firedRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || firedRef.current) return;
        firedRef.current = true;
        track('section_view', { section: id, path: pathname });
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, pathname]);

  return <div ref={ref}>{children}</div>;
}
