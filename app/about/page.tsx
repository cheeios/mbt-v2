import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import SectionView from '@/components/SectionView';
import TrackedLink from '@/components/TrackedLink';
import { bodyTextStyle } from '@/lib/page-styles';

export const metadata: Metadata = pageMetadata({
  title: 'About MBT',
  description:
    'MBT began on October 25, 2019 — a 19-year-old from Balintawak, Quezon City writing a transit proposal nobody asked for. This is how it grew.',
  path: '/about',
});

const MILESTONES = [
  {
    date: 'Oct 25, 2019',
    title: 'The first paper.',
    body: 'Written at home in Balintawak, Quezon City. A Yellow Line concept for EDSA. No institution, no name yet.',
    color: '#F6CF2B',
  },
  {
    date: '2019',
    title: 'A name takes shape.',
    body: '"Bus Transit System" evolves into "Metro Busway Transit." The MBT acronym is born.',
    color: '#D92B2B',
  },
  {
    date: 'Jun 2020',
    title: 'The proof arrives.',
    body: 'The EDSA Busway launches — dedicated median lane, proper stations, one operator. The Yellow Line concept, now operating.',
    color: '#F07020',
  },
  {
    date: '2019 – 2024',
    title: 'The network grows.',
    body: 'One corridor expands into 7 main BRT lines and 73+ feeder routes covering Metro Manila.',
    color: '#2D9E5F',
  },
  {
    date: 'June 2026',
    title: 'Manila Busway Transit.',
    body: 'Metro becomes Manila. Same MBT acronym, sharper identity. Version 4.1 — June 2026.',
    color: '#1E5FA8',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader prev={{ label: 'Discussion', href: '/discussion' }} />

      {/* ── Origin opener ─────────────────────────────────────── */}
      <SectionView id="about-origin">
      <section style={{ background: 'var(--ink-surface)', padding: '80px 40px 100px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel dark as="h1">The origin of Manila Busway Transit</SecLabel>
          <FadeIn>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(52px, 8vw, 104px)',
                color: 'white',
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
              }}
            >
              October 25,<br />2019.
            </div>
          </FadeIn>
          <FadeIn>
            <div
              style={{
                maxWidth: 560,
                marginTop: 40,
                fontSize: 16,
                fontWeight: 300,
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.85,
              }}
            >
              A 19-year-old from Balintawak, Quezon City sat down and started writing.
              There was no institution behind it, no grant, no title.
              There wasn&apos;t even a name for what this was yet.
            </div>
          </FadeIn>
        </div>
      </section>
      </SectionView>

      {/* ── Story + Timeline ──────────────────────────────────── */}
      <SectionView id="about-timeline">
      <section style={{ background: 'var(--white)', padding: '80px 40px' }}>
        <div
          className="two-col-grid"
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
            alignItems: 'start',
          }}
        >
          {/* Narrative */}
          <div>
            <SecLabel>How it grew</SecLabel>
            <FadeIn>
              <div style={bodyTextStyle}>
                <p>
                  The first paper covered a single corridor — EDSA, from Andres Bonifacio
                  Shrine in Caloocan to the Mall of Asia in Pasay. It was called
                  &ldquo;Bus Transit System&rdquo; at first. Then &ldquo;Metro Busway
                  Transit.&rdquo; The acronym MBT was born early and never left.
                </p>
                <p style={{ marginTop: 16 }}>
                  In June 2020, the EDSA Busway launched — a dedicated median lane, proper
                  boarding stations, one operator per route. The Yellow Line concept, written
                  in 2019, was now operating. Nobody asked for it to happen that way.
                  It just did.
                </p>
                <p style={{ marginTop: 16 }}>
                  The network grew from there. What started as one line became seven main BRT
                  corridors, each with underlying feeder routes reaching into the barangays.
                  By 2025–2026, the full name sharpened: Metro became Manila. Same three
                  letters. More precise home.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Timeline */}
          <div style={{ paddingTop: 4 }}>
            {MILESTONES.map((m, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 20,
                  paddingBottom: i < MILESTONES.length - 1 ? 32 : 0,
                  position: 'relative',
                }}
              >
                {/* Connector line */}
                {i < MILESTONES.length - 1 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: 5,
                      top: 13,
                      bottom: 0,
                      width: 1,
                      background: 'var(--border)',
                    }}
                  />
                )}
                {/* Dot */}
                <div
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '50%',
                    background: m.color,
                    flexShrink: 0,
                    marginTop: 3,
                    position: 'relative',
                    zIndex: 1,
                  }}
                />
                <div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--ink3)',
                      marginBottom: 4,
                    }}
                  >
                    {m.date}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: 'var(--ink)',
                      marginBottom: 6,
                    }}
                  >
                    {m.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 300,
                      color: 'var(--ink2)',
                      lineHeight: 1.7,
                    }}
                  >
                    {m.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </SectionView>

      {/* ── Position statement ────────────────────────────────── */}
      <SectionView id="about-position">
      <section style={{ background: 'var(--white)', padding: '60px 40px' }}>
        <div
          className="three-col-grid"
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 2,
          }}
        >
          {[
            {
              label: 'No political colors.',
              body: 'This proposal has no party affiliation, no government backing, and no corporate sponsor.',
            },
            {
              label: 'No institutional agenda.',
              body: 'MBT is not written to point fingers or shame any agency. It is a call for discussion and timely action.',
            },
            {
              label: 'Just the 14 million.',
              body: 'Filipino love for this city — and for every commuter moving through it every day — is the only agenda on every page.',
            },
          ].map((item) => (
            <div key={item.label} style={{ background: 'var(--bg2)', padding: '28px 24px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 18,
                  color: 'var(--ink)',
                  marginBottom: 12,
                  lineHeight: 1.3,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 300,
                  color: 'var(--ink2)',
                  lineHeight: 1.75,
                }}
              >
                {item.body}
              </div>
            </div>
          ))}
        </div>
      </section>
      </SectionView>

      {/* ── Bio + Actions ─────────────────────────────────────── */}
      <SectionView id="about-bio-actions">
      <section style={{ background: 'var(--white)', padding: '60px 40px 100px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>About this proposal</SecLabel>
          <div
            className="two-col-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 60,
              alignItems: 'start',
            }}
          >
            {/* Bio card */}
            <div>
              <div
                style={{
                  padding: '20px 24px',
                  background: 'var(--bg2)',
                  borderLeft: '3px solid var(--l2)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, marginBottom: 4 }}>
                  Carlo Corcuera
                </div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--ink3)',
                    marginBottom: 12,
                  }}
                >
                  Citizen · Transit Advocate · Developer
                </div>
                <a
                  href="mailto:carlo@mbt.ph"
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: 'var(--l6)',
                    textDecoration: 'none',
                  }}
                >
                  carlo@mbt.ph
                </a>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {/* Read the proposal */}
              <div style={{ background: 'var(--ink-surface)', padding: '32px 28px' }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.35)',
                    marginBottom: 16,
                  }}
                >
                  Read the full proposal
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.6)',
                    lineHeight: 1.8,
                    marginBottom: 20,
                  }}
                >
                  The complete MBT document covers the full network logic, governance framework,
                  bus models, cost estimates, provincial integration, and the case for the jeepney
                  — all in one place.
                </div>
                <TrackedLink
                  event="read_proposal"
                  eventProps={{ location: 'about' }}
                  href="/proposal"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 20px',
                    background: 'var(--l2)',
                    color: 'white',
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    borderRadius: 2,
                  }}
                >
                  Read the proposal
                </TrackedLink>
              </div>

              {/* Share */}
              <div style={{ background: 'var(--bg2)', padding: 28 }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--ink3)',
                    marginBottom: 12,
                  }}
                >
                  Share MBT
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'var(--ink2)',
                    lineHeight: 1.75,
                    marginBottom: 16,
                  }}
                >
                  If you believe Metro Manila&apos;s commuters deserve better — share this
                  proposal. Every conversation it starts is one step closer to making it real.
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    {
                      href: 'https://twitter.com/intent/tweet?text=Connecting+every+Juan,+wherever+in+Metro+Manila.+A+citizen+BRT+proposal+for+Metro+Manila%27s+14+million+daily+commuters.&url=https://mbt.ph',
                      label: 'Share on X / Twitter',
                      channel: 'twitter',
                    },
                    {
                      href: 'https://www.facebook.com/sharer/sharer.php?u=https://mbt.ph',
                      label: 'Share on Facebook',
                      channel: 'facebook',
                    },
                    {
                      href: "mailto:?subject=MBT — Manila Busway Transit&body=A citizen-driven BRT proposal for Metro Manila's 14 million daily commuters. Read more at https://mbt.ph",
                      label: 'Share via Email',
                      channel: 'email',
                    },
                  ].map((s) => (
                    <TrackedLink
                      key={s.label}
                      event="share_click"
                      eventProps={{ channel: s.channel }}
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '10px 14px',
                        background: 'var(--white)',
                        fontSize: 12,
                        color: 'var(--ink)',
                        textDecoration: 'none',
                        borderRadius: 2,
                      }}
                    >
                      <span style={{ fontWeight: 500 }}>{s.label}</span>
                    </TrackedLink>
                  ))}
                </div>
              </div>

              {/* AI disclosure */}
              <div style={{ background: 'var(--ink-surface)', padding: 28 }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.35)',
                    marginBottom: 16,
                  }}
                >
                  Built with AI assistance
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.8,
                    marginBottom: 16,
                  }}
                >
                  This proposal was researched, written, and designed with the help of two AI
                  tools. All ideas, route planning, network logic, and every strategic position
                  are the author&apos;s own. AI assisted with language and structure — not with
                  the thinking.
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                  <div style={{ background: 'rgba(255,255,255,0.06)', padding: '16px 18px' }}>
                    <div
                      style={{ fontSize: 13, fontWeight: 500, color: 'white', marginBottom: 4 }}
                    >
                      Claude
                    </div>
                    <div
                      style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}
                    >
                      Anthropic · Research synthesis, writing, visual layout, and iterative
                      document building.
                    </div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.06)', padding: '16px 18px' }}>
                    <div
                      style={{ fontSize: 13, fontWeight: 500, color: 'white', marginBottom: 4 }}
                    >
                      ChatGPT
                    </div>
                    <div
                      style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}
                    >
                      OpenAI · Used in 2023 research phase for data gathering and comparative
                      city analysis.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </SectionView>

      {/* ── Bottom nav ────────────────────────────────────────── */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          padding: '40px',
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'flex-start',
        }}
      >
        <a
          href="/discussion"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← Discussion
        </a>
      </div>
    </>
  );
}
