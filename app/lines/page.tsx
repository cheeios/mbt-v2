import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import LinesSection from '@/components/LinesSection';

export const metadata: Metadata = {
  title: 'The Lines — 7 BRT Corridors',
  description:
    '7 BRT corridors covering Metro Manila — EDSA, Quezon Ave., C5, Osmeña, Roxas Blvd., Aurora Blvd., and Ortigas Ave. 73+ feeder routes, 24/7 main line operations.',
};

export default function LinesPage() {
  return (
    <>
      <PageHeader
        group="The Solution"
        prev={{ label: 'EDSA Proof', href: '/edsa' }}
        next={{ label: 'Why BRT', href: '/why' }}
      />

      {/* LinesSection already handles its own padding and layout */}
      <div style={{ paddingTop: 32 }}>
        <LinesSection />
      </div>

      <div
        style={{
          borderTop: '1px solid var(--border)',
          padding: '40px',
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <a
          href="/edsa"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← EDSA Proof
        </a>
        <a
          href="/why"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: Why BRT →
        </a>
      </div>
    </>
  );
}
