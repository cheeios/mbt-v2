import type { Metadata } from 'next';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import EdsaDayPreview from '@/components/EdsaDayPreview';
import RouteMap from '@/components/RouteMap';
import { LINES } from '@/data/lines';
import { MAP_IMAGE } from '@/lib/seo';

// Title, description and share card come from the root layout defaults
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const LINE_COLORS = [
  '#F6CF2B', '#D92B2B', '#F07020',
  '#7B4F2E', '#2D9E5F', '#1E5FA8', '#7B3FA0',
];

const SECTIONS = [
  {
    group: 'The Issue',
    items: [
      {
        href: '/problem',
        label: 'The Problem',
        summary: 'Worst traffic in the world. 72% of road space consumed by 30% of trips. The math works against the majority every day.',
        accent: 'var(--l2)',
      },
      {
        href: '/hierarchy',
        label: 'Why It Fails',
        summary: "Metro Manila allocates its roads upside-down. The highest-capacity modes are squeezed into what remains after private vehicles take their share.",
        accent: 'var(--l3)',
      },
      {
        href: '/ltfrb',
        label: 'LTFRB',
        summary: 'Routes built for operators, not commuters. A 1987 framework governing a city that has completely transformed since.',
        accent: 'var(--l6)',
      },
      {
        href: '/simulation',
        label: 'Traffic Simulation',
        summary: 'Watch a modelled day of Metro Manila traffic, hour by hour — and how many people one bus lane or rail line could move instead.',
        accent: 'var(--l4)',
      },
    ],
  },
  {
    group: 'The Solution',
    items: [
      {
        href: '/edsa',
        label: 'EDSA Proof',
        summary: 'The Carousel already works. BRT is not experimental in Manila — it is operating. The question is why only one of seven corridors has been built.',
        accent: 'var(--l1)',
      },
      {
        href: '/lines',
        label: 'The Lines',
        summary: '7 BRT corridors, 79 feeder routes, 24/7 main line operations. One unified system for 14 million daily commuters.',
        accent: 'var(--l5)',
      },
      {
        href: '/why',
        label: 'Why BRT',
        summary: 'If building a subway takes a generation, we need a solution that works in this one — built in months, not decades.',
        accent: 'var(--l6)',
      },
    ],
  },
  {
    group: 'Context',
    items: [
      {
        href: '/jeepney',
        label: 'The Jeepney',
        summary: "Not a transit problem — a cultural institution put in the wrong place. MBT opposes the blanket phaseout. Route rationalization, not replacement.",
        accent: 'var(--l3)',
      },
      {
        href: '/gateways',
        label: 'Gateways',
        summary: 'Provincial buses stop at the gate. MBT takes it from there. VGC in the north, PITX in the south.',
        accent: 'var(--l5)',
      },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        style={{
          minHeight: '100vh',
          padding: 'calc(var(--nav-h) + 80px) 40px 80px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Grid background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.4,
          }}
        />
        {/* Visual map — right-side hero art */}
        <div
          className="hidden md:block"
          style={{
            position: 'absolute',
            top: '50%',
            right: '-1px',         /* ← nudge left/right */
            transform: 'translateY(-50%)',  /* ← nudge up/down */
            width: '46vw',          /* ← resize */
            pointerEvents: 'none',
            opacity: 0.48,          /* ← dim/brighten */
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MAP_IMAGE.visual} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>

        {/* Line routes background SVG */}
        <div
          style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}
        >
          <svg
            viewBox="0 0 1400 900"
            preserveAspectRatio="xMidYMid slice"
            style={{ width: '100%', height: '100%', position: 'absolute' }}
          >
            <polyline points="0,220 240,220 240,420 560,420" fill="none" stroke="#F6CF2B" strokeWidth="2" opacity="0.12" />
            <polyline points="0,380 120,380 120,180 460,180 460,540 780,540" fill="none" stroke="#D92B2B" strokeWidth="2" opacity="0.12" />
            <polyline points="240,0 240,120 680,120 680,340 1000,340" fill="none" stroke="#F07020" strokeWidth="2" opacity="0.12" />
            <polyline points="460,900 460,680 780,680 780,240 1100,240" fill="none" stroke="#2D9E5F" strokeWidth="2" opacity="0.12" />
            <polyline points="1400,440 1020,440 1020,120 680,120" fill="none" stroke="#1E5FA8" strokeWidth="2" opacity="0.12" />
            <polyline points="680,900 680,580 360,580 360,360 0,360" fill="none" stroke="#7B3FA0" strokeWidth="2" opacity="0.1" />
          </svg>
        </div>

        <div style={{ position: 'relative', zIndex: 2, maxWidth: 820 }}>
          <FadeIn>
            <div
              style={{
                fontSize: 11,
                fontWeight: 400,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--ink3)',
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{ display: 'block', width: 24, height: 1, background: 'var(--ink3)' }} />
              mbt.ph · Manila Busway Transit
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(52px, 9vw, 120px)',
                lineHeight: 0.88,
                letterSpacing: '-0.02em',
                color: 'var(--ink)',
                marginBottom: 24,
              }}
            >
              Connecting<br />every Juan.
            </h1>
          </FadeIn>

          <FadeIn delay={200}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 40 }}>
              {LINE_COLORS.map((c, i) => (
                <span
                  key={i}
                  style={{
                    display: 'block',
                    height: 5,
                    borderRadius: 3,
                    flex: 1,
                    maxWidth: 48,
                    background: c,
                  }}
                />
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={250}>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: 'clamp(16px, 2.2vw, 22px)',
                color: 'var(--ink2)',
                lineHeight: 1.6,
                maxWidth: 560,
                marginBottom: 40,
              }}
            >
              Wherever in Metro Manila. A citizen-driven proposal for a complete city bus
              network — 7 BRT corridors, 79 routes, and one unified system for 14 million
              daily commuters.
            </p>
          </FadeIn>

          <FadeIn delay={350}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link
                href="/lines"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '13px 24px',
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  borderRadius: 2,
                  background: 'var(--ink)',
                  color: 'var(--bg)',
                  border: '1.5px solid var(--ink)',
                }}
              >
                Explore the network
              </Link>
              <Link
                href="/proposal"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '13px 24px',
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  borderRadius: 2,
                  background: 'transparent',
                  color: 'var(--ink)',
                  border: '1.5px solid var(--ink)',
                }}
              >
                Read the full proposal
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Hero stats */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            right: 40,
            gap: 2,
          }}
          className="hidden md:flex"
        >
          {[
            { num: '7', label: 'BRT corridors', accent: false },
            { num: '79', label: 'Feeder routes', accent: false },
            { num: '24/7', label: 'Main line ops', accent: false },
            { num: '2019', label: 'Conceived', accent: true },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: stat.accent ? 'var(--l2)' : 'var(--white)',
                padding: '18px 22px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 28,
                  lineHeight: 1,
                  color: stat.accent ? 'white' : 'var(--ink)',
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: stat.accent ? 'rgba(255,255,255,0.65)' : 'var(--ink3)',
                  marginTop: 4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── NETWORK OVERVIEW ── */}
      <section
        style={{
          background: 'var(--white)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          padding: '60px 40px',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {/* Header */}
          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--ink3)',
              marginBottom: 32,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            The network
            <span style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }} />
            <Link
              href="/routes"
              style={{
                fontSize: 10,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--ink3)',
                textDecoration: 'none',
              }}
            >
              View full network →
            </Link>
          </div>

          {/* Two-column: map + line list */}
          <div
            className="routes-layout"
            style={{
              display: 'grid',
              gridTemplateColumns: '280px minmax(0, 1fr)',
              gap: 40,
              alignItems: 'start',
            }}
          >
            {/* Map */}
            <div className="hidden md:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={MAP_IMAGE.visual} alt="MBT network map — 7 proposed BRT lines across Metro Manila" style={{ width: '100%', height: 'auto', display: 'block' }} />
              <p
                style={{
                  marginTop: 8,
                  fontSize: 10,
                  color: 'var(--ink3)',
                  fontStyle: 'italic',
                  lineHeight: 1.6,
                }}
              >
                Figure not to scale. All stations proposed — subject to revision.
              </p>
            </div>

            {/* Line list */}
            <div>
              {LINES.map((line) => {
                const isOperating = line.id === 1;
                return (
                  <Link
                    key={line.id}
                    href={`/routes/${line.slug}`}
                    style={{ textDecoration: 'none', display: 'block' }}
                  >
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '4px 56px 1fr',
                        alignItems: 'center',
                        minHeight: 60,
                        background: isOperating ? line.bgCard : 'var(--white)',
                        borderBottom: '1px solid var(--border)',
                        transition: 'background 0.15s',
                      }}
                      className="line-link-hover"
                    >
                      {/* Color bar */}
                      <div style={{ height: '100%', minHeight: 60, background: line.color }} />
                      {/* Lx badge */}
                      <div
                        style={{
                          padding: '0 14px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          gap: 3,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 18,
                            lineHeight: 1,
                            color: line.textColor,
                          }}
                        >
                          L{line.id}
                        </div>
                        <div
                          style={{
                            width: 16,
                            height: 3,
                            borderRadius: 2,
                            background: line.color,
                          }}
                        />
                      </div>
                      {/* Info */}
                      <div style={{ padding: '12px 16px 12px 0' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            flexWrap: 'wrap',
                          }}
                        >
                          <span
                            style={{
                              fontSize: 13,
                              fontWeight: 500,
                              color: 'var(--ink)',
                              lineHeight: 1.3,
                            }}
                          >
                            {line.name}
                          </span>
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 300,
                              color: 'var(--ink3)',
                            }}
                          >
                            ({line.geo})
                          </span>
                          {isOperating && (
                            <span
                              style={{
                                fontSize: 9,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                padding: '2px 8px',
                                background: '#2D9E5F',
                                color: 'white',
                                borderRadius: 2,
                                fontWeight: 500,
                              }}
                            >
                              Now Operating
                            </span>
                          )}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: 'var(--ink3)',
                            marginTop: 3,
                            lineHeight: 1.4,
                          }}
                        >
                          {line.from} → {line.to}
                        </div>
                        <div
                          style={{
                            fontSize: 10,
                            color: 'var(--ink3)',
                            marginTop: 2,
                            letterSpacing: '0.02em',
                          }}
                        >
                          {line.stops} stops · {line.km} km
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}

              {/* Stats row */}
              <div
                style={{
                  display: 'flex',
                  gap: 2,
                  marginTop: 2,
                  flexWrap: 'wrap',
                }}
              >
                {[
                  { num: '7', label: 'Main lines' },
                  { num: '131.42', label: 'Total km' },
                  { num: '121', label: 'Total stops' },
                  { num: '79', label: 'Feeder routes' },
                ].map((s) => (
                  <div
                    key={s.label}
                    style={{
                      flex: 1,
                      minWidth: 80,
                      padding: '12px 16px',
                      background: 'var(--bg2)',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 22,
                        lineHeight: 1,
                        color: 'var(--ink)',
                      }}
                    >
                      {s.num}
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--ink3)',
                        marginTop: 4,
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── A DAY ON EDSA (teaser for /simulation) ── */}
      <EdsaDayPreview />

      {/* ── SECTION TEASERS ── */}
      <section style={{ padding: '80px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
        <FadeIn>
          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--ink3)',
              marginBottom: 56,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            The proposal
            <span style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }} />
          </div>
        </FadeIn>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
          {SECTIONS.map((section) => (
            <FadeIn key={section.group}>
              <div>
                {/* Group label */}
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--ink3)',
                    marginBottom: 16,
                    paddingBottom: 12,
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  {section.group}
                </div>

                {/* Cards */}
                <div
                  className="three-col-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${section.items.length === 2 ? 2 : 3}, 1fr)`,
                    gap: 2,
                  }}
                >
                  {section.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      style={{ textDecoration: 'none', display: 'block' }}
                    >
                      <div
                        style={{
                          background: 'var(--white)',
                          padding: '28px 24px',
                          borderTop: `3px solid ${item.accent}`,
                          height: '100%',
                          transition: 'background 0.15s',
                        }}
                        className="line-link-hover"
                      >
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 500,
                            color: 'var(--ink)',
                            marginBottom: 10,
                            letterSpacing: '-0.01em',
                          }}
                        >
                          {item.label}
                        </div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 300,
                            color: 'var(--ink2)',
                            lineHeight: 1.7,
                            marginBottom: 20,
                          }}
                        >
                          {item.summary}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--ink3)',
                          }}
                        >
                          Read more →
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* About CTA */}
        <FadeIn>
          <div style={{ marginTop: 64 }}>
            <Link
              href="/about"
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  background: 'var(--bg2)',
                  padding: '32px 28px',
                }}
                className="line-link-hover"
              >
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--ink3)',
                    marginBottom: 10,
                  }}
                >
                  About the proposal
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(20px, 2.5vw, 28px)',
                    color: 'var(--ink)',
                    marginBottom: 8,
                    lineHeight: 1.15,
                  }}
                >
                  A citizen&apos;s plan, drawn to the same standard.
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'var(--ink2)',
                    lineHeight: 1.7,
                    marginBottom: 20,
                  }}
                >
                  MBT began in 2019. No political agenda. Filipino love for this city is the only
                  thing behind every page.
                </div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--ink3)',
                  }}
                >
                  About MBT →
                </div>
              </div>
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
