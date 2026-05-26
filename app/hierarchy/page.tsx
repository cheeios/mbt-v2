import type { Metadata } from 'next';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { h2Style, bodyTextStyle } from '@/lib/page-styles';

export const metadata: Metadata = {
  title: 'Why It Fails — The Transportation Hierarchy',
  description:
    'Metro Manila allocates its roads in reverse. Private vehicles occupy the vast majority of road width while rail and bus — the highest-capacity modes — are squeezed into what remains.',
};

export default function HierarchyPage() {
  return (
    <>
      <PageHeader
        group="The Issue"
        prev={{ label: 'The Problem', href: '/problem' }}
        next={{ label: 'LTFRB', href: '/ltfrb' }}
      />

      <section style={{ background: 'var(--white)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>Figure 1.1 — The transportation hierarchy</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}
          >
            <div>
              <svg width="100%" viewBox="0 0 400 430" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <style>{`.ht{font-family:Georgia,serif;font-style:italic;fill:var(--ink);text-anchor:middle;dominant-baseline:central;}`}</style>
                </defs>
                <polygon points="20,20 380,20 340,78 60,78" fill="var(--ink)" opacity="0.07" />
                <line x1="20" y1="20" x2="380" y2="20" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="20" y1="20" x2="60" y2="78" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="380" y1="20" x2="340" y2="78" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="60" y1="78" x2="340" y2="78" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="49" fontSize="11">
                  Rail System | LRT 1, LRT 2, MRT 3, MRT 7, PNR
                </text>
                <polygon points="60,78 340,78 305,133 95,133" fill="var(--ink)" opacity="0.04" />
                <line x1="60" y1="78" x2="95" y2="133" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="340" y1="78" x2="305" y2="133" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="95" y1="133" x2="305" y2="133" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="106" fontSize="11">
                  Bus System | City Buses, Provincial Buses
                </text>
                <polygon points="95,133 305,133 272,186 128,186" fill="var(--ink)" opacity="0.04" />
                <line x1="95" y1="133" x2="128" y2="186" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="305" y1="133" x2="272" y2="186" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="128" y1="186" x2="272" y2="186" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="160" fontSize="11">
                  UV Express, Jeepney
                </text>
                <polygon points="128,186 272,186 241,238 159,238" fill="var(--ink)" opacity="0.04" />
                <line x1="128" y1="186" x2="159" y2="238" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="272" y1="186" x2="241" y2="238" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="159" y1="238" x2="241" y2="238" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="212" fontSize="10">
                  TNVS Cars, Taxi, Private Vehicles
                </text>
                <polygon points="159,238 241,238 214,302 186,302" fill="var(--ink)" opacity="0.04" />
                <line x1="159" y1="238" x2="186" y2="302" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="241" y1="238" x2="214" y2="302" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="186" y1="302" x2="214" y2="302" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="263" fontSize="10">
                  Tricycle, Motorcycle, Habal-habal
                </text>
                <polygon points="186,302 214,302 200,362" fill="var(--ink)" opacity="0.08" />
                <line x1="186" y1="302" x2="200" y2="362" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="214" y1="302" x2="200" y2="362" stroke="var(--ink)" strokeWidth="1.5" />
                <text className="ht" x="200" y="322" fontSize="10">
                  Bike, Walk
                </text>
                <text
                  fontFamily="Arial,sans-serif"
                  fontSize="9"
                  fill="var(--ink3)"
                  x="200"
                  y="400"
                  textAnchor="middle"
                >
                  Widest = highest people-carrying capacity per unit of road
                </text>
              </svg>
            </div>
            <div>
              <FadeIn>
                <h1 style={h2Style}>Metro Manila&apos;s roads are allocated upside-down.</h1>
              </FadeIn>
              <FadeIn>
                <div style={{ ...bodyTextStyle, marginTop: 20 }}>
                  <p>
                    The inverted pyramid shows the modes that carry the most people at the top —
                    rail, then buses. At the narrowest tip: the individual pedestrian or cyclist.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    Today, Metro Manila allocates its roads in reverse. Private vehicles — which
                    sit in the middle tiers — occupy the vast majority of road width. Rail and bus,
                    the top two tiers, are squeezed into what remains.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    MBT does not propose eliminating private vehicles. It proposes correcting the
                    allocation — giving the highest-capacity modes the road priority they need to
                    actually function at capacity.{' '}
                    <em style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
                      One BRT lane moves more people than four car lanes.
                    </em>
                  </p>
                </div>
              </FadeIn>
              <div
                className="two-col-grid"
                style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginTop: 28 }}
              >
                <div style={{ background: 'var(--ink-surface)', color: 'white', padding: 24 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 36,
                      color: 'var(--l1)',
                      lineHeight: 1,
                    }}
                  >
                    72%
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: 'rgba(255,255,255,0.45)',
                      marginTop: 6,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    of road traffic is private vehicles
                  </div>
                </div>
                <div style={{ background: 'var(--bg2)', padding: 24 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 36,
                      color: 'var(--l2)',
                      lineHeight: 1,
                    }}
                  >
                    30%
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: 'var(--ink3)',
                      marginTop: 6,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    of person-km traveled by car
                  </div>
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
          href="/problem"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← The Problem
        </a>
        <a
          href="/ltfrb"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: LTFRB →
        </a>
      </div>
    </>
  );
}
