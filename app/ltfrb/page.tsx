import type { Metadata } from 'next';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { h2Style, bodyTextStyle, cardBodyStyle } from '@/lib/page-styles';

export const metadata: Metadata = {
  title: 'LTFRB — Why the Current System Fails',
  description:
    'The LTFRB framework was written in 1987. Routes still exist because an operator found them profitable — not because a planner found them necessary. There is no network map. No unified card.',
};

export default function LtfrbPage() {
  return (
    <>
      <PageHeader
        group="The Issue"
        prev={{ label: 'Why It Fails', href: '/hierarchy' }}
        next={{ label: 'EDSA Proof', href: '/edsa' }}
      />

      <section style={{ background: 'var(--bg)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>Why the current system fails</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            <div>
              <FadeIn>
                <h1 style={h2Style}>
                  Routes are built for operators.<br />Not for commuters.
                </h1>
              </FadeIn>
              <FadeIn>
                <div style={{ ...bodyTextStyle, marginTop: 20 }}>
                  <p>
                    The Land Transportation Franchising and Regulatory Board was established in{' '}
                    <strong style={{ fontWeight: 500, color: 'var(--ink)' }}>1987</strong> — when
                    Metro Manila still had large undeveloped areas. Its model made sense then:
                    operators propose routes, government approves or denies.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    That logic no longer holds. Today, all 636 km² of Metro Manila is fully
                    built-out — and actively expanding. The Manila Bay reclamation projects, the
                    construction of the New Manila International Airport (NMIA) in Bulacan, and new
                    expressway corridors within and adjacent to the metro will bring additional trip
                    demand into an already saturated road network. MBT does not compete with these
                    investments. It complements them — providing the internal distribution network
                    that makes large-scale infrastructure useful to the daily commuter.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    Yet the LTFRB framework hasn&apos;t changed. Routes still exist because an
                    operator found them profitable — not because a planner found them necessary.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    <em style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
                      There is no network map. No unified card. No single authority accountable for
                      the whole.
                    </em>
                  </p>
                </div>
              </FadeIn>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {[
                {
                  color: 'var(--l2)',
                  q: 'Who maintains the stations?',
                  a: 'MMDA led the EDSA Carousel improvements — but has no mandate or budget to maintain an expanded network. Neither does each LGU. No one has formally answered this.',
                },
                {
                  color: 'var(--l3)',
                  q: 'Who is accountable for driver conduct?',
                  a: 'Bus drivers carry dozens of lives per trip but fall under the same LTO framework as private license holders. The elevated duty of care has no regulatory structure.',
                },
                {
                  color: 'var(--l6)',
                  q: "Why don't operators reinvest in the system?",
                  a: 'Operators collect fares but bear no obligation to improve the infrastructure they use. Rail revenues cycle back into the system. Bus revenues do not.',
                },
              ].map((item) => (
                <div
                  key={item.q}
                  style={{
                    background: 'var(--white)',
                    padding: 28,
                    borderTop: `3px solid ${item.color}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 500,
                      color: 'var(--ink)',
                      marginBottom: 6,
                    }}
                  >
                    {item.q}
                  </div>
                  <div style={cardBodyStyle}>{item.a}</div>
                  <span
                    style={{
                      display: 'inline-block',
                      marginTop: 10,
                      padding: '3px 10px',
                      background: '#FEF0F0',
                      fontSize: 10,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--l2)',
                      borderRadius: 2,
                    }}
                  >
                    Gray area
                  </span>
                </div>
              ))}
              <div style={{ background: 'var(--ink-surface)', padding: '20px 28px' }}>
                <div
                  style={{ fontSize: 12, fontWeight: 500, color: 'white', marginBottom: 4 }}
                >
                  MBT closes all three gaps.
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.6,
                  }}
                >
                  One governing body. One network. One authority accountable to the commuter — not
                  to franchise holders.
                </div>
              </div>
            </div>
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
          href="/hierarchy"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← Why It Fails
        </a>
        <a
          href="/edsa"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: EDSA Proof →
        </a>
      </div>
    </>
  );
}
