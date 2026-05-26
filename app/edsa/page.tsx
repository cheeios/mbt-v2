import type { Metadata } from 'next';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { h2Style, bodyTextStyle } from '@/lib/page-styles';

export const metadata: Metadata = {
  title: 'EDSA Proof of Concept — MBT Line 1 Already Works',
  description:
    'The EDSA Busway, launched June 2020, is live proof of BRT. MBT\'s Yellow Line (L1) extends the Carousel concept to Navotas in the north and SM MOA in the south.',
};

export default function EdsaPage() {
  return (
    <>
      <PageHeader
        group="The Solution"
        prev={{ label: 'LTFRB', href: '/ltfrb' }}
        next={{ label: 'The Lines', href: '/lines' }}
      />

      <section style={{ background: 'var(--white)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>Proof of concept — EDSA Carousel</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            <div>
              <FadeIn>
                <h1 style={h2Style}>
                  The EDSA Carousel is Line 1.<br />It already works.
                </h1>
              </FadeIn>
              <FadeIn>
                <div style={{ ...bodyTextStyle, marginTop: 20 }}>
                  <p>
                    The EDSA Busway, launched in June 2020, is live proof of MBT&apos;s core
                    argument. When buses are given a dedicated median lane, separated from mixed
                    traffic, with proper boarding stations — they work. Travel times drop. Ridership
                    climbs.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    MBT&apos;s Yellow Line (L1) closely mirrors the existing Carousel with two key
                    differences: the terminus shifts to Navotas Terminal in the north and SM Mall of
                    Asia in the south — both more logical anchors — and a refined stop list that
                    eliminates redundant loading points.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    <em style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
                      BRT is not experimental in Manila. It is already operating. The question is
                      why only one of seven corridors has been built.
                    </em>
                  </p>
                </div>
              </FadeIn>
            </div>
            <div
              className="two-col-grid"
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}
            >
              <div style={{ background: 'var(--l2)', color: 'white', padding: '32px 24px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1 }}>
                  16.7
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'rgba(255,255,255,0.65)',
                    marginTop: 6,
                    lineHeight: 1.5,
                  }}
                >
                  km of dedicated median bus lane, Monumento to PITX
                </div>
              </div>
              <div style={{ background: 'var(--bg2)', padding: '32px 24px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1 }}>
                  33
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--ink3)',
                    marginTop: 6,
                    lineHeight: 1.5,
                  }}
                >
                  Bus stations along the EDSA Busway at launch
                </div>
              </div>
              <div style={{ background: 'var(--ink-surface)', color: 'white', padding: '32px 24px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 40, lineHeight: 1 }}>
                  370K+
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'rgba(255,255,255,0.5)',
                    marginTop: 6,
                    lineHeight: 1.5,
                  }}
                >
                  Estimated daily passengers served
                </div>
              </div>
              <div
                style={{
                  background: 'var(--white)',
                  border: '1px solid var(--border)',
                  padding: '32px 24px',
                }}
              >
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1 }}>
                  24
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--ink3)',
                    marginTop: 6,
                    lineHeight: 1.5,
                  }}
                >
                  Proposed MBT stop count for Yellow Line — same number, refined alignment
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
          href="/ltfrb"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← LTFRB
        </a>
        <a
          href="/lines"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: The Lines →
        </a>
      </div>
    </>
  );
}
