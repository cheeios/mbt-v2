import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';

// A real 404 (not a redirect) so search engines drop dead URLs instead of
// indexing them as duplicates of /routes
export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: '/routes', label: 'All BRT routes' },
  { href: '/map', label: 'Transit map' },
  { href: '/', label: 'Home' },
];

export default function NotFound() {
  return (
    <>
      <PageHeader group="404" />
      <section style={{ background: 'var(--white)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel as="h1">Page not found</SecLabel>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(28px, 4vw, 44px)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              maxWidth: 640,
            }}
          >
            This stop isn&apos;t on the network.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 40 }}>
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: 10,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                  textDecoration: 'none',
                  padding: '8px 14px',
                  border: '1px solid var(--border)',
                  borderRadius: 2,
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
