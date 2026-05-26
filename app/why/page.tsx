import type { Metadata } from 'next';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { h2Style } from '@/lib/page-styles';

export const metadata: Metadata = {
  title: 'Why BRT — The Case for Bus Rapid Transit',
  description:
    'BRT mirrors railway logic exactly — median stations, dedicated lanes, high-capacity buses. If building a subway takes a generation, we need a solution that works in this one.',
};

export default function WhyPage() {
  return (
    <>
      <PageHeader
        group="The Solution"
        prev={{ label: 'The Lines', href: '/lines' }}
        next={{ label: 'Jeepney', href: '/jeepney' }}
      />

      <section style={{ padding: '0 0 100px', background: 'var(--ink-surface)', color: 'white' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 40px 0' }}>
          <SecLabel dark>The case for BRT</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            <FadeIn>
              <h1 style={{ ...h2Style, color: 'white' }}>
                If building a subway takes a generation, we need a solution that works in this one.
              </h1>
            </FadeIn>
            <div style={{ paddingTop: 8 }}>
              <FadeIn>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.85,
                  }}
                >
                  Bus Rapid Transit is not a compromise. BRT mirrors railway logic exactly — median
                  stations, dedicated lanes, high-capacity buses. Cities like Bogotá, Curitiba,
                  Jakarta, and Bangkok have proven it delivers rail-level capacity on roads that
                  already exist. Manila already proved it on EDSA. The question is when — not if —
                  the other six corridors follow.
                </p>
                <div
                  style={{
                    marginTop: 24,
                    padding: '20px 24px',
                    background: 'rgba(255,255,255,0.06)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.3)',
                      marginBottom: 8,
                    }}
                  >
                    Compare
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: 16,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 32,
                          color: 'var(--l1)',
                        }}
                      >
                        ₱17–36B
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: 'rgba(255,255,255,0.35)',
                          marginTop: 2,
                        }}
                      >
                        MBT Phase 1 rough estimate
                      </div>
                    </div>
                    <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.2)' }}>vs</div>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 32,
                          color: 'rgba(255,255,255,0.4)',
                        }}
                      >
                        ₱355B+
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: 'rgba(255,255,255,0.35)',
                          marginTop: 2,
                        }}
                      >
                        Metro Manila Subway (33km)
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
          <div
            className="three-col-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 2,
              marginTop: 48,
            }}
          >
            {[
              {
                color: 'var(--l1)',
                title: 'Faster to deploy',
                body: 'BRT uses existing roads with lane reconfiguration, median platforms, and dedicated signals — a fraction of the timeline and cost of underground rail. Implementation in months, not decades.',
              },
              {
                color: 'var(--l5)',
                title: 'Rail-comparable capacity',
                body: 'Articulated buses carry 140–150 passengers. A BRT corridor with signal priority can move 20,000+ passengers per hour per direction — comparable to light rail at a fraction of the cost.',
              },
              {
                color: 'var(--l6)',
                title: 'Designed to connect, not compete',
                body: 'MBT eliminates duplicate stops where LRT and MRT already operate. One beep card. One network. It extends existing rail — and when the subway arrives, it becomes its feeder system.',
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderTop: `3px solid ${card.color}`,
                  padding: '32px 28px',
                }}
              >
                <h3
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'white',
                    marginBottom: 10,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.75,
                  }}
                >
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
          href="/lines"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← The Lines
        </a>
        <a
          href="/jeepney"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: Jeepney →
        </a>
      </div>
    </>
  );
}
