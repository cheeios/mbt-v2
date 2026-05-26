import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { cardBodyStyle } from '@/lib/page-styles';

export const metadata: Metadata = {
  title: 'The Jeepney — MBT\'s Position on the Phaseout',
  description:
    'MBT opposes the blanket jeepney phaseout. The jeepney is not a transit problem — it\'s a cultural institution put in the wrong place. Route rationalization, not replacement.',
};

export default function JeepneyPage() {
  return (
    <>
      <PageHeader
        group="Context"
        prev={{ label: 'Why BRT', href: '/why' }}
        next={{ label: 'Gateways', href: '/gateways' }}
      />

      <section style={{ background: 'var(--white)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>On the jeepney phaseout — MBT says no</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginBottom: 2 }}
          >
            <div style={{ background: 'var(--ink-surface)', color: 'white', padding: '40px 36px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(18px, 2.5vw, 26px)',
                  lineHeight: 1.35,
                  color: 'white',
                  marginBottom: 20,
                }}
              >
                &ldquo;The jeepney is not a transit problem. It is a cultural institution that has
                been put in the wrong place.&rdquo;
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.85,
                }}
              >
                <p>
                  The traditional jeepney does not belong on EDSA, C5, or Roxas Boulevard. It was
                  never designed for highways — and mixing it with buses and trucks at speed is
                  where the safety and congestion issues come from.
                </p>
                <p style={{ marginTop: 12 }}>
                  Remove it from those roads — not by banning it, but by giving those roads to BRT
                  — and the jeepney finds its natural home: the barangay streets, the narrow
                  collectors, the last-mile corridors where no articulated bus can go.
                </p>
              </div>
            </div>
            <div style={{ background: 'var(--l3)', color: 'white', padding: '40px 36px' }}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.5)',
                  marginBottom: 14,
                }}
              >
                The cultural argument
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 22,
                  color: 'white',
                  lineHeight: 1.3,
                  marginBottom: 16,
                }}
              >
                Celebrate it. Don&apos;t erase it.
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: 1.85,
                }}
              >
                <p>
                  The jeepney is one of the most recognizable symbols of Filipino identity in the
                  world. The hand-painted murals, the chrome horses, the names of saints along the
                  side — these are a living folk art tradition born from repurposed WWII vehicles
                  that became something entirely our own.
                </p>
                <p style={{ marginTop: 12 }}>
                  The so-called e-jeepney, frankly, is a different vehicle entirely — closer to a
                  mini-bus or coaster in form and function. What the traditional jeepney actually
                  needs is proper enforcement, safety standards, and route rationalization. Not
                  replacement.
                </p>
              </div>
            </div>
          </div>
          <div
            className="three-col-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}
          >
            {[
              {
                title: 'What MBT opposes',
                body: 'A blanket phaseout that eliminates traditional jeepneys with no acknowledgment of the cultural and economic loss it represents.',
                tag: 'Opposed',
                tagBg: 'rgba(217,43,43,0.12)',
                tagColor: 'var(--l2)',
              },
              {
                title: 'What MBT proposes',
                body: 'Route rationalization — jeepneys off highways and major arterials (which BRT now serves), retained as Tier 3 lines on narrow streets where buses cannot operate.',
                tag: 'Supported',
                tagBg: 'rgba(45,158,95,0.12)',
                tagColor: 'var(--l5)',
              },
              {
                title: 'On e-jeepneys',
                body: "The e-jeepney is not a jeepney — it is a mini-bus in a different body. What traditional jeepneys need is proper safety enforcement and appropriate routing, not forced replacement.",
                tag: "Regulate, don't replace",
                tagBg: 'rgba(240,112,32,0.12)',
                tagColor: 'var(--l3)',
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{ background: 'var(--bg2)', padding: '24px 28px' }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: 'var(--ink)',
                    marginBottom: 8,
                  }}
                >
                  {item.title}
                </div>
                <div style={cardBodyStyle}>{item.body}</div>
                <span
                  style={{
                    display: 'inline-block',
                    marginTop: 10,
                    padding: '3px 10px',
                    background: item.tagBg,
                    fontSize: 10,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: item.tagColor,
                    borderRadius: 2,
                  }}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 2,
              background: 'var(--ink-surface)',
              padding: '24px 32px',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(14px, 1.8vw, 18px)',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.6,
            }}
          >
            Metro Manila&apos;s roads are as creative as its people. There are streets in Cubao,
            Tondo, and Sampaloc where no articulated bus will ever fit. The jeepney was made for
            those streets. Let it work there — celebrated and properly routed — while BRT handles
            everything it was never suited for.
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
          href="/why"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← Why BRT
        </a>
        <a
          href="/gateways"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: Gateways →
        </a>
      </div>
    </>
  );
}
