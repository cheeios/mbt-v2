import type { Metadata } from 'next';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import {
  h2Style,
  bodyTextStyle,
  darkStatLabelStyle,
  cardH3Style,
  cardBodyStyle,
} from '@/lib/page-styles';

export const metadata: Metadata = {
  title: 'The Problem — Metro Manila Transit',
  description:
    'Metro Manila ranked worst in global traffic in 2023. Car travel accounts for 30% of person-km but takes up 72% of road traffic. The math works against the majority every single day.',
};

export default function ProblemPage() {
  return (
    <>
      <PageHeader
        group="The Issue"
        next={{ label: 'Why It Fails', href: '/hierarchy' }}
      />

      <section style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
        <SecLabel>The problem</SecLabel>

        <div className="two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          <FadeIn>
            <h1 style={h2Style}>
              Metro Manila&apos;s roads were built for cars.<br />Its people aren&apos;t.
            </h1>
          </FadeIn>
          <FadeIn>
            <div style={bodyTextStyle}>
              <p>
                Car travel accounts for just 30% of person-km traveled in Metro Manila — but it
                takes up 72% of road traffic. A single bus moves 80–150 people in the space of
                2–3 cars. The math works against the majority of road users every single day.
              </p>
              <p style={{ marginTop: 16 }}>
                The bus system that exists today was structured by LTFRB rules written in 1987.
                Routes are created when an operator finds them profitable — not when a planner
                finds them necessary. There is no network. There is no map. There is no single
                authority accountable for the whole.
              </p>
              <p style={{ marginTop: 16 }}>
                <em style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
                  Metro Manila ranked worst in global traffic in 2023, per the TomTom Traffic
                  Index — beating 386 cities across 55 countries.
                </em>
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginTop: 48 }}
          >
            <div style={{ background: 'var(--ink-surface)', color: 'white', padding: '36px 32px' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1 }}>
                ₱3.5B
              </div>
              <div style={darkStatLabelStyle}>Lost daily to traffic congestion — JICA 2017</div>
            </div>
            <div
              style={{
                background: 'var(--white)',
                padding: '36px 32px',
                borderTop: '3px solid var(--l3)',
              }}
            >
              <h3 style={cardH3Style}>Buses stuck in the same gridlock</h3>
              <p style={cardBodyStyle}>
                Without dedicated lanes or signal priority, city buses share lanes with private
                vehicles. They stop anywhere, follow no fixed schedule, and offer no reliability
                advantage over driving.
              </p>
            </div>
            <div
              style={{
                background: 'var(--white)',
                padding: '36px 32px',
                borderTop: '3px solid var(--l6)',
              }}
            >
              <h3 style={cardH3Style}>No network — only disconnected routes</h3>
              <p style={cardBodyStyle}>
                Commuters stitch together transfers with no guarantee of connection. There is no
                unified map, no single card, no system logic. Every ride is a gamble against time
                and chance.
              </p>
            </div>
            <div style={{ background: 'var(--l2)', padding: '36px 32px' }}>
              <div
                style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1, color: 'white' }}
              >
                2032
              </div>
              <div style={darkStatLabelStyle}>
                Earliest Metro Manila Subway partial ops — DOTr 2025
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Next section CTA */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          padding: '40px',
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <a
          href="/hierarchy"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          Next: Why It Fails →
        </a>
      </div>
    </>
  );
}
