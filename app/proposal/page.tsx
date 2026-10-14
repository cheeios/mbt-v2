import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import FadeIn from '@/components/FadeIn';
import SecLabel from '@/components/SecLabel';
import TrackedLink from '@/components/TrackedLink';
import { h2Style } from '@/lib/page-styles';

export const metadata: Metadata = pageMetadata({
  title: 'Metro Manila BRT Proposal',
  description:
    'Manila Busway Transit — a citizen proposal for 7 bus rapid transit (BRT) corridors and 73+ feeder routes across Metro Manila. Version 4 · 2026.',
  path: '/proposal',
  ogTitle: 'MBT Proposal | Manila Busway Transit',
  ogDescription:
    'Seven corridors. One network. A citizen proposal connecting every Juan, wherever in Metro Manila.',
});

const LINE_COLORS: { code: string; name: string; color: string; sub: string; from: string; to: string; stops: number }[] = [
  { code: 'L1', name: 'EDSA Line',        color: '#F6CF2B', sub: 'YELLOW', from: 'Navotas',    to: 'SM MOA',              stops: 25 },
  { code: 'L2', name: 'Quezon Ave. Line', color: '#D92B2B', sub: 'RED',    from: 'Novaliches', to: 'Met. Theater',         stops: 21 },
  { code: 'L3', name: 'C5 Line',          color: '#F07020', sub: 'ORANGE', from: 'Libis',      to: 'East Service Terminal',stops: 12 },
  { code: 'L4', name: 'Osmeña Line',      color: '#7B4F2E', sub: 'BROWN',  from: 'P. Quirino',  to: 'Muntinlupa',          stops: 12 },
  { code: 'L5', name: 'Roxas Blvd. Line', color: '#2D9E5F', sub: 'GREEN',  from: 'Navotas',    to: 'PITX',                stops: 18 },
  { code: 'L6', name: 'Aurora Blvd. Line',color: '#1E5FA8', sub: 'BLUE',   from: 'Cubao',      to: 'Sumulong Hwy',        stops: 12 },
  { code: 'L7', name: 'Ortigas Ave. Line',color: '#7B3FA0', sub: 'VIOLET', from: 'Gilmore',    to: 'Taytay Rotonda',      stops: 18 },
];

const PYRAMID_ROWS = [
  'Rail System  |  LRT 1, LRT 2, MRT 3, MRT 7, PNR',
  'Bus System  |  City Buses, Provincial Buses',
  'UV Express, Jeepney',
  'MVS, Taxi, Private Vehicles',
  'Tricycle, Motorcycle, Habal-habal',
  'Bike, Walk',
];

const SOURCES = [
  { n: 1, label: 'GMA Network — JICA ₱3.5B Daily Traffic Loss', body: 'GMA Network. "JICA: Metro Manila loses ₱3.5 billion daily due to traffic." February 2018.' },
  { n: 2, label: 'ABS-CBN — Metro Manila Subway 2032',          body: 'ABS-CBN News. "Metro Manila Subway partial operations by 2032." March 2025.' },
  { n: 3, label: 'DOTr — LTFRB Official Mandate',               body: 'Department of Transportation. "LTFRB — established June 19, 1987 via Executive Order No. 125." dotr.gov.ph' },
  { n: 4, label: 'TomTom Traffic Index — Metro Manila 2023',    body: 'TomTom Traffic Index 2023. Metro Manila ranked worst globally — beating 386 cities across 55 countries.' },
  { n: 5, label: 'IBON Foundation — Transport Mode Share',       body: 'IBON Foundation. "Metro Manila\'s Transport Chaos." Transport Series No. 1 — citing JICA/DOTr MUCEP data: 30% person-km, 72% PCU-km.' },
  { n: 6, label: 'PNA — Valenzuela Gateway Complex',             body: 'Philippine News Agency. "New Valenzuela Gateway Complex (VGC) Bus Terminal." August 2018. pna.gov.ph' },
  { n: 7, label: 'DOTr/MMDA — EDSA Carousel Data',              body: 'DOTr/MMDA public records. EDSA Busway: 16.7km, 33 stations at launch, 370,000+ estimated daily passengers.' },
];

const secLabel: React.CSSProperties = {
  fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 40,
  display: 'flex', alignItems: 'center', gap: 14,
};
const tag: React.CSSProperties = {
  display: 'inline-block', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase',
  padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 2, color: 'var(--ink3)', marginTop: 10,
};
const darkTag: React.CSSProperties = {
  display: 'inline-block', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase',
  padding: '3px 8px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 2,
  color: 'rgba(255,255,255,0.45)', marginTop: 10,
};
const card: React.CSSProperties = {
  background: 'var(--bg2)', padding: '24px 28px', borderRadius: 0, borderTop: '3px solid var(--border)',
};
const statNum: React.CSSProperties = {
  fontFamily: 'var(--font-serif)', fontSize: 'clamp(40px, 6vw, 68px)', lineHeight: 1, letterSpacing: '-0.03em',
};

export default function ProposalPage() {
  return (
    <>
      <style>{`
        .prop-wrap { max-width: 1100px; margin: 0 auto; padding: 0 40px; }
        @media (max-width: 640px) { .prop-wrap { padding: 0 20px; } }
        .prop-two { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
        @media (max-width: 768px) { .prop-two { grid-template-columns: 1fr; gap: 40px; } }
        .prop-three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; }
        @media (max-width: 768px) { .prop-three { grid-template-columns: 1fr; } }
        .prop-four  { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
        @media (max-width: 960px) { .prop-four { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 540px) { .prop-four { grid-template-columns: 1fr; } }
        .stat-grid  { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
        @media (max-width: 768px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } }
        .brt-grid   { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; }
        @media (max-width: 640px) { .brt-grid { grid-template-columns: 1fr; } }
        .toc-grid   { display: grid; grid-template-columns: 1fr 1fr; gap: 0 60px; }
        @media (max-width: 640px) { .toc-grid { grid-template-columns: 1fr; } }
        .prop-scroll-nav { display: flex; gap: 0; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--border); }
        .prop-scroll-nav::-webkit-scrollbar { display: none; }
        .prop-scroll-nav a {
          flex-shrink: 0; padding: 12px 20px; font-size: 10px; letter-spacing: 0.18em;
          text-transform: uppercase; color: var(--ink3); text-decoration: none;
          border-right: 1px solid var(--border); white-space: nowrap; transition: background 0.15s, color 0.15s;
        }
        .prop-scroll-nav a:hover { background: var(--bg2); color: var(--ink); }
        .line-row { display: flex; align-items: stretch; border-bottom: 1px solid var(--border); }
        .line-row:last-child { border-bottom: none; }
        .line-swatch { width: 5px; flex-shrink: 0; }
        .line-meta { width: 180px; flex-shrink: 0; padding: 18px 20px; border-right: 1px solid var(--border); }
        @media (max-width: 640px) { .line-meta { width: 140px; } }
        .line-body  { flex: 1; padding: 18px 24px; font-size: 14px; line-height: 1.75; color: var(--ink2); }
        .map-card { border: 1px solid var(--border); overflow: hidden; background: var(--bg2); }
        .map-img  { width: 100%; display: block; }
        .map-footer { padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; gap: 12; border-top: 1px solid var(--border); }
        .source-row { padding: 16px 0; border-bottom: 1px solid var(--border); }
        .source-row:last-child { border-bottom: none; }
        .gw-card { padding: 28px; border: 1px solid var(--border); }
        .prop-quote { background: var(--bg2); border-left: 3px solid var(--l2); padding: 24px 28px; margin: 28px 0; }
        .prop-quote p { font-family: var(--font-serif); font-style: italic; font-size: clamp(16px, 2.5vw, 22px); line-height: 1.55; color: var(--ink); }
        .gw-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 32px; }
        @media (max-width: 768px) { .gw-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .gw-grid { grid-template-columns: 1fr; } }
        .timeline-row { display: grid; grid-template-columns: 100px 1fr; gap: 24px; padding: 20px 0; border-bottom: 1px solid var(--border); }
        .timeline-row:last-child { border-bottom: none; }
        .maps-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        @media (max-width: 640px) { .maps-grid { grid-template-columns: 1fr; } }
      `}</style>

      {/* ── COVER / HERO ──────────────────────────────────────────────────── */}
      <section
        id="cover"
        style={{
          background: 'var(--ink-surface)',
          paddingTop: 'var(--nav-h)',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Grid overlay */}
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
        {/* Corner rectangles — decorative */}
        <div aria-hidden style={{ position: 'absolute', top: 80, right: 80, width: 200, height: 140, border: '1px solid rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
        <div aria-hidden style={{ position: 'absolute', top: 160, right: 200, width: 120, height: 80, border: '1px solid rgba(255,255,255,0.04)', pointerEvents: 'none' }} />
        <div aria-hidden style={{ position: 'absolute', bottom: 160, right: 100, width: 160, height: 100, border: '1px solid rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

        {/* Top label */}
        <div className="prop-wrap" style={{ paddingTop: 40, paddingBottom: 0 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
            MBT.PH · CITIZEN PROPOSAL · VERSION 4
          </div>
        </div>

        {/* Main branding */}
        <div className="prop-wrap" style={{ flex: 1, paddingTop: 80, paddingBottom: 60 }}>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(80px, 18vw, 160px)',
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
              color: 'white',
            }}
          >
            MBT
          </div>

          {/* Line color bar */}
          <div style={{ display: 'flex', gap: 0, marginTop: 24, marginBottom: 28 }}>
            {LINE_COLORS.map((l) => (
              <div key={l.code} style={{ height: 5, flex: 1, background: l.color }} />
            ))}
          </div>

          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(24px, 4vw, 36px)',
              color: 'rgba(255,255,255,0.85)',
              lineHeight: 1.2,
              marginBottom: 12,
            }}
          >
            Manila Busway Transit
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(16px, 2.5vw, 22px)',
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.4,
            }}
          >
            Connecting every Juan, wherever in Metro Manila.
          </div>

          {/* Stats bar */}
          <div className="stat-grid" style={{ marginTop: 60 }}>
            {[
              { n: '7',    label: 'BRT Corridors' },
              { n: '131.42',  label: 'Total KM' },
              { n: '121',  label: 'Total Stops' },
              { n: '79',   label: 'Feeder Routes', accent: true },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  background: s.accent ? 'var(--l2)' : 'rgba(255,255,255,0.06)',
                  padding: '28px 24px',
                }}
              >
                <div style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontFamily: 'var(--font-serif)', color: 'white', lineHeight: 1, letterSpacing: '-0.03em' }}>{s.n}</div>
                <div style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: s.accent ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.4)', marginTop: 8 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom author + version row */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            padding: '28px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16,
            background: 'rgba(0,0,0,0.2)',
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>Carlo I. Corcuera</div>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginTop: 4 }}>
              Citizen · Transit Advocate · Developer
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>carlo@mbt.ph</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Version 4 · 2026</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', marginTop: 4 }}>For research and advocacy only</div>
          </div>
        </div>
      </section>

      {/* ── SECTION NAV ───────────────────────────────────────────────────── */}
      <nav className="prop-scroll-nav" aria-label="Proposal sections">
        {[
          ['#intent',   '00 — Intent'],
          ['#toc',      'Contents'],
          ['#problem',  '01 — Problem'],
          ['#hierarchy','02 — Hierarchy'],
          ['#ltfrb',    '03 — LTFRB'],
          ['#edsa',     '04 — EDSA Proof'],
          ['#lines',    '05 — The Lines'],
          ['#whybrt',   '06 — Why BRT'],
          ['#maps',     'Maps'],
          ['#jeepney',  '07 — Jeepney'],
          ['#gateways', '08 — Gateways'],
          ['#discussion','09 — Discussion'],
          ['#about',    '10 — About'],
          ['#sources',  'Sources'],
        ].map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>

      {/* ── 00 — A NOTE ON INTENT ─────────────────────────────────────────── */}
      <section id="intent" style={{ background: 'var(--white)' }}>
        <div className="prop-wrap" style={{ padding: '80px 40px 80px' }}>
          <FadeIn>
            <div style={secLabel}>Before anything else <span style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }} /></div>
            <div className="prop-two">
              <div>
                <h1 style={{ ...h2Style, marginBottom: 32 }}>
                  This proposal is not written to point fingers.
                </h1>
              </div>
              <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                <p>
                  It is not here to publicly shame any government agency, humiliate any official, or assign blame
                  for the state of Metro Manila&apos;s public transportation. That is not the purpose — and it has
                  never been the purpose since this began in 2019.
                </p>
                <p style={{ marginTop: 20 }}>
                  What this is, plainly, is a call for discussion. A call for timeliness in the executive rulings and
                  orders that concern public transportation. A call to take seriously what every Filipino commuter
                  already lives — the daily reality of a city that moves millions of people on systems that have
                  not fundamentally changed since the 1980s.
                </p>
                <p style={{ marginTop: 20 }}>
                  There are no political colors here. No drama. No agenda beyond this: <em>we can do better, and
                  we should start now.</em>
                </p>
                <p style={{ marginTop: 20 }}>
                  Metro Manila&apos;s commuters are not a statistic. They are students getting to school, workers
                  supporting families, entrepreneurs building things, teachers crossing the city to educate the
                  next generation. They deserve a system that respects their time and their dignity.
                </p>
              </div>
            </div>

            <div className="prop-quote">
              <p>
                &ldquo;Filipino love for this city — and for the 14 million people moving through it every
                single day — is the only agenda behind every page of this proposal.&rdquo;
              </p>
            </div>

            <div
              style={{
                marginTop: 28, padding: '20px 24px', background: 'var(--bg2)',
                fontSize: 13, lineHeight: 1.85, color: 'var(--ink3)', fontWeight: 300,
              }}
            >
              <p>
                This document is for research and advocacy purposes only. It is not affiliated with any
                government agency, transport authority, or political group. All routes and corridors are
                proposals subject to revision based on commuter demand, road conditions, and further
                technical study.
              </p>
              <p style={{ marginTop: 12, fontStyle: 'italic' }}>
                This network belongs to Metro Manila — and Metro Manila will always have the final say.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── TABLE OF CONTENTS ─────────────────────────────────────────────── */}
      <section id="toc" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px' }}>
          <FadeIn>
            <h2 style={{ ...h2Style, marginBottom: 48 }}>Contents</h2>
            <div className="toc-grid">
              {/* Left column — The Issue + The Solution */}
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--l2)', marginBottom: 20 }}>The Issue</div>
                {[
                  { n: '01', title: 'The Problem',              sub: 'Worst traffic globally. ₱3.5B lost daily. 72% of roads consumed by 30% of trips.', href: '#problem' },
                  { n: '02', title: 'The Transportation Hierarchy', sub: 'Figure 1.1 — Roads allocated upside-down.',  href: '#hierarchy' },
                  { n: '03', title: 'LTFRB — Why the System Fails', sub: 'Routes built for operators, not commuters. A 1987 model for a 2026 city.', href: '#ltfrb' },
                ].map((r) => (
                  <a key={r.n} href={r.href} style={{ display: 'flex', gap: 20, padding: '16px 0', borderBottom: '1px solid var(--border)', textDecoration: 'none' }}>
                    <span style={{ fontSize: 11, color: 'var(--ink3)', flexShrink: 0, paddingTop: 2 }}>{r.n}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.3 }}>{r.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 4, lineHeight: 1.5 }}>{r.sub}</div>
                    </div>
                  </a>
                ))}

                <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--l5)', marginTop: 32, marginBottom: 20 }}>The Solution</div>
                {[
                  { n: '04', title: 'EDSA Proof of Concept',  sub: 'The Carousel is Line 1. It already works. 370K+ daily.', href: '#edsa' },
                  { n: '05', title: 'The 7 Lines',            sub: 'Seven corridors, one network. Why these routes and why in this order.', href: '#lines' },
                  { n: '06', title: 'Why BRT',                sub: '₱17–36B versus ₱355B+. Rail-comparable capacity in months, not decades.', href: '#whybrt' },
                ].map((r) => (
                  <a key={r.n} href={r.href} style={{ display: 'flex', gap: 20, padding: '16px 0', borderBottom: '1px solid var(--border)', textDecoration: 'none' }}>
                    <span style={{ fontSize: 11, color: 'var(--ink3)', flexShrink: 0, paddingTop: 2 }}>{r.n}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.3 }}>{r.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 4, lineHeight: 1.5 }}>{r.sub}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Right column — Context + Personal */}
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--l6)', marginBottom: 20 }}>Context</div>
                {[
                  { n: '07', title: 'The Jeepney',   sub: 'Not a transit problem. A cultural institution put in the wrong place.', href: '#jeepney' },
                  { n: '08', title: 'The Six Gateways', sub: 'Provincial buses stop at the gate. MBT takes it from there.', href: '#gateways' },
                  { n: '—',  title: 'The Maps',      sub: 'Transit network map and visual overview map.', href: '#maps' },
                ].map((r) => (
                  <a key={r.n + r.title} href={r.href} style={{ display: 'flex', gap: 20, padding: '16px 0', borderBottom: '1px solid var(--border)', textDecoration: 'none' }}>
                    <span style={{ fontSize: 11, color: 'var(--ink3)', flexShrink: 0, paddingTop: 2 }}>{r.n}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.3 }}>{r.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 4, lineHeight: 1.5 }}>{r.sub}</div>
                    </div>
                  </a>
                ))}

                <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--ink3)', marginTop: 32, marginBottom: 20 }}>Personal</div>
                {[
                  { n: '09', title: 'Discussion — These Are My Thoughts', sub: 'On urban planning, the car question, government action, and why this continues.', href: '#discussion' },
                  { n: '10', title: 'About & Origin',  sub: 'October 25, 2019. Balintawak, Quezon City. A 19-year-old and a blank page.', href: '#about' },
                  { n: '—',  title: 'Disclaimer & Sources', sub: 'Living document. Research and advocacy only.', href: '#sources' },
                ].map((r) => (
                  <a key={r.n + r.title} href={r.href} style={{ display: 'flex', gap: 20, padding: '16px 0', borderBottom: '1px solid var(--border)', textDecoration: 'none' }}>
                    <span style={{ fontSize: 11, color: 'var(--ink3)', flexShrink: 0, paddingTop: 2 }}>{r.n}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.3 }}>{r.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 4, lineHeight: 1.5 }}>{r.sub}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Line color strip */}
            <div style={{ display: 'flex', marginTop: 48, gap: 0 }}>
              {LINE_COLORS.map((l) => (
                <div
                  key={l.code}
                  style={{ flex: 1, background: l.color, padding: '10px 12px' }}
                >
                  <div style={{ fontSize: 9, fontWeight: 700, color: l.code === 'L4' ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.55)', letterSpacing: '0.12em' }}>{l.code}</div>
                  <div style={{ fontSize: 9, color: l.code === 'L4' ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.45)', marginTop: 2 }}>{l.name.split(' ')[0]}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 01 — THE PROBLEM ──────────────────────────────────────────────── */}
      <section id="problem" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>01 — The Issue · The Problem</SecLabel>
            <div className="prop-two" style={{ marginBottom: 40 }}>
              <div>
                <h2 style={{ ...h2Style, marginBottom: 24 }}>
                  Metro Manila&apos;s roads were built for cars.<br />Its people aren&apos;t.
                </h2>
              </div>
              <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                <p>
                  Car travel accounts for just 30% of person-km traveled in Metro Manila — but it takes
                  up 72% of road traffic. A single bus moves 80–150 people in the space of 2–3 cars.
                  The math works against the majority of road users every single day.
                </p>
                <p style={{ marginTop: 16 }}>
                  The bus system today was structured by LTFRB rules written in 1987. Routes exist
                  because an operator found them profitable — not because a planner found them necessary.
                  There is no network. There is no map. There is no single authority accountable for the whole.
                </p>
                <p style={{ marginTop: 16, fontStyle: 'italic', color: 'var(--ink3)' }}>
                  Metro Manila ranked worst in global traffic in 2023, per the TomTom Traffic Index — beating
                  386 cities across 55 countries.<sup style={{ fontSize: 9 }}>[4]</sup>
                </p>
              </div>
            </div>

            <div className="stat-grid">
              <div style={{ background: 'var(--bg2)', padding: '28px 24px', gridColumn: 'span 1' }}>
                <div style={{ ...statNum, color: 'var(--l2)' }}>₱3.5B</div>
                <div style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink3)', marginTop: 8 }}>
                  Lost daily to traffic congestion — JICA 2017<sup style={{ fontSize: 8 }}>[1]</sup>
                </div>
              </div>
              <div style={{ background: 'var(--bg2)', padding: '28px 24px' }}>
                <div style={card}>
                  <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 10 }}>Buses stuck in the same gridlock</div>
                  <div style={{ fontSize: 13, lineHeight: 1.75, color: 'var(--ink2)', fontWeight: 300 }}>
                    Without dedicated lanes or signal priority, city buses share lanes with private vehicles.
                    They stop anywhere, follow no fixed schedule, and offer no reliability advantage over driving.
                  </div>
                </div>
              </div>
              <div style={{ background: 'var(--bg2)', padding: '28px 24px' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 10 }}>No network — only disconnected routes</div>
                  <div style={{ fontSize: 13, lineHeight: 1.75, color: 'var(--ink2)', fontWeight: 300 }}>
                    Commuters stitch together transfers with no guarantee of connection. There is no unified map,
                    no single card, no system logic. Every ride is a gamble against time and chance.
                  </div>
                </div>
              </div>
              <div style={{ background: 'var(--l2)', padding: '28px 24px' }}>
                <div style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontFamily: 'var(--font-serif)', color: 'white', lineHeight: 1, letterSpacing: '-0.03em' }}>2032</div>
                <div style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginTop: 8 }}>
                  Earliest Metro Manila Subway partial ops — DOTR 2025<sup style={{ fontSize: 8 }}>[2]</sup>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 02 — TRANSPORTATION HIERARCHY ─────────────────────────────────── */}
      <section id="hierarchy" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>02 — The Issue · Figure 1.1 — The Transportation Hierarchy</SecLabel>
            <div className="prop-two">
              {/* Inverted pyramid */}
              <div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, marginBottom: 16 }}>
                  {PYRAMID_ROWS.map((row, i) => {
                    const pct = [100, 85, 68, 54, 40, 26][i];
                    return (
                      <div
                        key={i}
                        style={{
                          width: `${pct}%`,
                          padding: '8px 12px',
                          border: '1px solid var(--border)',
                          fontSize: 10,
                          textAlign: 'center',
                          color: 'var(--ink2)',
                          letterSpacing: '0.03em',
                          background: i === 0 ? 'var(--bg2)' : 'transparent',
                        }}
                      >
                        {row}
                      </div>
                    );
                  })}
                </div>
                <div style={{ fontSize: 10, color: 'var(--ink3)', letterSpacing: '0.1em', textAlign: 'center' }}>
                  Widest = highest people-carrying capacity per unit of road
                </div>
              </div>

              <div>
                <h2 style={{ ...h2Style, marginBottom: 24 }}>
                  Metro Manila&apos;s roads are allocated upside-down.
                </h2>
                <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                  <p>
                    The pyramid shows the modes that carry the most people at the top — rail, then buses.
                    At the narrowest tip: the pedestrian.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    Today, Metro Manila allocates its roads in reverse. <strong style={{ color: 'var(--l2)' }}>Private vehicles
                    occupy the vast majority of road width.</strong> Rail and bus, the top two tiers, are squeezed
                    into what remains.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    MBT does not propose eliminating private vehicles. It proposes correcting the allocation —
                    giving the highest-capacity modes the road priority they need to actually function at capacity.
                  </p>
                  <p style={{ marginTop: 16, fontStyle: 'italic' }}>One BRT lane moves more people than four car lanes.</p>
                </div>

                <div className="stat-grid" style={{ marginTop: 32 }}>
                  <div style={{ background: 'var(--ink-surface)', padding: '20px 20px' }}>
                    <div style={{ fontSize: 40, fontFamily: 'var(--font-serif)', color: 'white', lineHeight: 1, letterSpacing: '-0.03em' }}>72%</div>
                    <div style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>of road traffic is private vehicles</div>
                  </div>
                  <div style={{ background: 'var(--bg2)', padding: '20px 20px' }}>
                    <div style={{ fontSize: 40, fontFamily: 'var(--font-serif)', color: 'var(--ink)', lineHeight: 1, letterSpacing: '-0.03em' }}>30%</div>
                    <div style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink3)', marginTop: 6 }}>of person-km traveled by car</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 03 — LTFRB ────────────────────────────────────────────────────── */}
      <section id="ltfrb" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>03 — The Issue · Why the Current System Fails</SecLabel>
            <div className="prop-two">
              <div>
                <h2 style={{ ...h2Style, marginBottom: 24 }}>
                  Routes are built for operators.<br />Not for commuters.
                </h2>
                <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                  <p>
                    The Land Transportation Franchising and Regulatory Board was established in <strong>1987</strong> —
                    when Metro Manila still had large undeveloped areas. Its model made sense then: operators
                    propose routes, government approves or denies.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    That logic no longer holds. Today, all 636 km² of Metro Manila is fully built-out — and
                    actively expanding. The Manila Bay reclamation projects, the construction of the New Manila
                    International Airport (NMIA) in Bulacan, and new expressway corridors within and adjacent
                    to the metro will bring additional trip demand into an already saturated road network. MBT
                    does not compete with these investments — it provides the internal distribution network that
                    makes large-scale infrastructure useful to the daily commuter.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    Yet the LTFRB framework hasn&apos;t changed. Routes still exist because an operator found them
                    profitable — not because a planner found them necessary.
                  </p>
                  <p style={{ marginTop: 16, fontStyle: 'italic' }}>
                    There is no network map. No unified card. No single authority accountable for the whole.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {[
                  {
                    q: 'Who maintains the stations?',
                    a: 'MMDA led the EDSA Carousel improvements — but has no mandate or budget to maintain an expanded network. Neither does each LGU. No one has formally answered this.',
                    tag: 'GRAY AREA',
                  },
                  {
                    q: 'Who is accountable for driver conduct?',
                    a: 'Bus drivers carry dozens of lives per trip but fall under the same LTO framework as private license holders. The elevated duty of care has no regulatory structure.',
                    tag: 'GRAY AREA',
                  },
                  {
                    q: 'Why don\'t operators reinvest?',
                    a: 'Operators collect fares but bear no obligation to improve the infrastructure they use. Rail revenues cycle back into the system. Bus revenues do not.',
                    tag: 'GRAY AREA',
                  },
                ].map((item) => (
                  <div key={item.q} style={{ padding: '20px 24px', border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>{item.q}</div>
                    <div style={{ fontSize: 13, lineHeight: 1.75, color: 'var(--ink2)', fontWeight: 300 }}>{item.a}</div>
                    <div style={tag}>{item.tag}</div>
                  </div>
                ))}
                <div style={{ background: 'var(--ink-surface)', padding: '20px 24px' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'white', marginBottom: 6 }}>MBT closes all three gaps.</div>
                  <div style={{ fontSize: 13, lineHeight: 1.75, color: 'rgba(255,255,255,0.6)', fontWeight: 300 }}>
                    One governing body. One network. One authority accountable to the commuter — not to franchise holders.
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 04 — EDSA PROOF OF CONCEPT ────────────────────────────────────── */}
      <section id="edsa" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>04 — The Solution · Proof of Concept — EDSA Carousel</SecLabel>
            <div className="prop-two">
              <div>
                <h2 style={{ ...h2Style, marginBottom: 24 }}>
                  The EDSA Carousel is Line 1.<br />It already works.
                </h2>
                <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                  <p>
                    The EDSA Busway, launched in June 2020, is live proof of MBT&apos;s core argument. When buses
                    are given a dedicated median lane, separated from mixed traffic, with proper boarding stations
                    — they work. Travel times drop. Ridership climbs.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    MBT&apos;s Yellow Line (L1) closely mirrors the existing Carousel with two key differences:
                    the terminus shifts to Navotas Terminal in the north and SM Mall of Asia in the south —
                    both more logical anchors — and a refined stop list that eliminates redundant loading points.
                  </p>
                  <p style={{ marginTop: 16, fontStyle: 'italic' }}>
                    BRT is not experimental in Manila. It is already operating. The question is why only one
                    of seven corridors has been built.
                  </p>
                </div>
              </div>

              <div className="stat-grid">
                {[
                  { n: '16.7', label: 'KM dedicated median lane, Monumento to PITX', accent: true },
                  { n: '33',   label: 'Bus stations along the EDSA Busway at launch' },
                  { n: '370K+',label: 'Estimated daily passengers served', accent: true },
                  { n: '24',   label: 'Proposed MBT stop count for Yellow Line — same number, refined alignment' },
                ].map((s) => (
                  <div
                    key={s.label}
                    style={{
                      background: s.accent ? 'var(--ink-surface)' : 'var(--bg2)',
                      padding: '28px 20px',
                    }}
                  >
                    <div style={{ ...statNum, color: s.accent ? 'white' : 'var(--ink)' }}>{s.n}</div>
                    <div style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: s.accent ? 'rgba(255,255,255,0.5)' : 'var(--ink3)', marginTop: 8, lineHeight: 1.5 }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 05 — THE 7 LINES ──────────────────────────────────────────────── */}
      <section id="lines" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>05 — The Solution · The 7 Main Lines</SecLabel>
            <h2 style={{ ...h2Style, marginBottom: 16 }}>Seven corridors. One network.</h2>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300, maxWidth: 640, marginBottom: 48 }}>
              Each BRT main line occupies one dedicated median lane — physically separated from mixed traffic,
              operating 24 hours, 7 days a week.
            </p>

            <SecLabel>Why these corridors</SecLabel>

            <div style={{ border: '1px solid var(--border)' }}>
              {LINE_COLORS.map((l) => {
                const descs: Record<string, string> = {
                  L1: 'EDSA — extended to where it actually starts. The Yellow Line passes through Malabon and Navotas before EDSA. Navotas Terminal is the shared terminus with L5 Green — the critical junction for commuters arriving from Cavite, Batangas, and Laguna via PITX.',
                  L2: 'From UP to España — no transfer needed. Commonwealth and Quezon Avenue connect northern QC communities through UP Campus and down to España, Manila. Students and workers get a direct, uninterrupted ride. Complements MRT 7 and connects into LRT 1.',
                  L3: "EDSA's alter ego on the east side. C5 connects Libis, Pasig, BGC, and Taguig — yet has no dedicated transit. The Orange Line gives the east side what EDSA gives the west.",
                  L4: 'Maximizing SLEX — south to the heart of Manila. Osmeña Highway connects Manila City southward to Muntinlupa. For commuters from the south, this line moves them into the heart of Manila without multiple transfers.',
                  L5: 'Cavite to northern Manila — along the bay. From PITX (gateway for Cavite, Batangas, Laguna) northward along Manila Bay to Navotas. Shared terminus with L1 Yellow. Primary link to the network for bayside communities.',
                  L6: 'East to Cubao — connecting Marikina, Antipolo, and Rizal. Connects Marikina, Antipolo, and Rizal province into LRT 2 and MRT 3 at Araneta Center. Effectively makes Rizal part of the Metro Manila transit network.',
                  L7: "Rizal to Pasig to Gilmore — the east's second path in. Runs from Taytay Rotonda through Pasig City to Gilmore, QC. Intersects L3 Orange at C5/Ortigas and connects into L1 Yellow at Gilmore — one of the key cross-connectors in the network.",
                };
                return (
                  <div key={l.code} className="line-row">
                    <div className="line-swatch" style={{ background: l.color }} />
                    <div className="line-meta">
                      <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: l.color, marginBottom: 4 }}>
                        {l.code} {l.sub}
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.2, marginBottom: 6 }}>{l.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink3)', lineHeight: 1.5 }}>
                        {l.from} → {l.to}<br />
                        {l.stops} stops
                      </div>
                    </div>
                    <div className="line-body">{descs[l.code]}</div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 06 — WHY BRT ──────────────────────────────────────────────────── */}
      <section id="whybrt" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>06 — The Solution · The Case for BRT</SecLabel>
            <div className="prop-two" style={{ marginBottom: 48 }}>
              <div>
                <h2 style={{ ...h2Style }}>
                  If building a subway takes a generation, we need a solution that works in this one.
                </h2>
              </div>
              <div>
                <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                  <p>
                    Bus Rapid Transit is not a compromise. BRT mirrors railway logic exactly — median stations,
                    dedicated lanes, high-capacity buses. Cities like Bogotá, Curitiba, Jakarta, and Bangkok have
                    proven it delivers rail-level capacity on roads that already exist. Manila already proved it
                    on EDSA.
                  </p>
                </div>

                {/* Cost compare */}
                <div style={{ marginTop: 28, padding: '24px', border: '1px solid var(--border)', background: 'var(--bg2)' }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 16 }}>Compare</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontSize: 32, fontFamily: 'var(--font-serif)', color: 'var(--l5)', lineHeight: 1, letterSpacing: '-0.03em' }}>₱17–36B</div>
                      <div style={{ fontSize: 10, color: 'var(--ink3)', marginTop: 4 }}>MBT Phase 1 rough estimate</div>
                    </div>
                    <div style={{ fontSize: 14, color: 'var(--ink3)', fontWeight: 300 }}>vs</div>
                    <div>
                      <div style={{ fontSize: 28, fontFamily: 'var(--font-serif)', color: 'var(--ink3)', lineHeight: 1, letterSpacing: '-0.03em' }}>₱355B+</div>
                      <div style={{ fontSize: 10, color: 'var(--ink3)', marginTop: 4 }}>Metro Manila Subway (33km)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="brt-grid">
              {[
                {
                  h: 'Faster to deploy',
                  b: 'BRT uses existing roads with lane reconfiguration, median platforms, and dedicated signals — a fraction of the timeline and cost of underground rail. Months, not decades.',
                },
                {
                  h: 'Rail-comparable capacity',
                  b: 'Articulated buses carry 140–150 passengers. A BRT corridor can move 20,000+ passengers per hour per direction — comparable to light rail at a fraction of the cost.',
                },
                {
                  h: 'Designed to connect, not compete',
                  b: 'MBT eliminates duplicate stops where LRT and MRT operate. One beep card. One network. When the subway arrives, MBT becomes its feeder system.',
                },
              ].map((c) => (
                <div key={c.h} style={{ padding: '28px 24px', background: 'var(--bg2)', borderTop: '3px solid var(--l5)' }}>
                  <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 12, lineHeight: 1.3 }}>{c.h}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.75, color: 'var(--ink2)', fontWeight: 300 }}>{c.b}</div>
                </div>
              ))}
            </div>

            <div className="prop-quote" style={{ marginTop: 36 }}>
              <p>
                &ldquo;The question is not whether BRT works in Manila. The EDSA Carousel answered that in June 2020.
                The question is when the other six corridors follow.&rdquo;
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── MAPS ──────────────────────────────────────────────────────────── */}
      <section id="maps" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>The Maps</SecLabel>
            <h2 style={{ ...h2Style, marginBottom: 16 }}>Network maps.</h2>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300, maxWidth: 640, marginBottom: 48 }}>
              Two maps cover the MBT network — the detailed transit map showing all corridors, stops,
              and feeder routes; and the visual overview map for a high-level read.
            </p>

            <div className="maps-grid">
              {/* Transit Map */}
              <div className="map-card">
                <div style={{ background: 'var(--bg2)', overflow: 'hidden', maxHeight: 480 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/transit-map.svg"
                    alt="MBT Transit Map — 7 BRT corridors and feeder routes across Metro Manila"
                    className="map-img"
                    style={{ objectFit: 'cover', display: 'block', width: '100%' }}
                  />
                </div>
                <div className="map-footer">
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>Transit Map</div>
                    <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2 }}>All corridors, stops, and feeder routes</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <a
                      href="/map"
                      style={{
                        fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
                        color: 'var(--ink)', textDecoration: 'none', padding: '6px 12px',
                        border: '1px solid var(--border)', borderRadius: 2, whiteSpace: 'nowrap',
                      }}
                    >
                      View Interactive
                    </a>
                    <TrackedLink
                      event="download_pdf"
                      eventProps={{ location: 'proposal-transit-map' }}
                      href="/TransitMap_MBT.pdf"
                      download="MBT-Transit-Map.pdf"
                      style={{
                        fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
                        color: 'white', textDecoration: 'none', padding: '6px 12px',
                        background: 'var(--ink-surface)', borderRadius: 2, whiteSpace: 'nowrap',
                      }}
                    >
                      Download PDF
                    </TrackedLink>
                  </div>
                </div>
              </div>

              {/* Visual Map */}
              <div className="map-card">
                <div style={{ background: 'var(--bg2)', overflow: 'hidden', maxHeight: 480 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/visual-map.svg"
                    alt="MBT Visual Map — high-level overview of the Manila Busway Transit network"
                    className="map-img"
                    style={{ objectFit: 'cover', display: 'block', width: '100%' }}
                  />
                </div>
                <div className="map-footer">
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>Visual Map</div>
                    <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2 }}>High-level network overview</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <a
                      href="/visual-map.svg"
                      download="MBT-Visual-Map.svg"
                      style={{
                        fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
                        color: 'white', textDecoration: 'none', padding: '6px 12px',
                        background: 'var(--ink-surface)', borderRadius: 2, whiteSpace: 'nowrap',
                      }}
                    >
                      Download SVG
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 07 — THE JEEPNEY ──────────────────────────────────────────────── */}
      <section id="jeepney" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>07 — Context · On the Jeepney Phaseout — MBT Says No</SecLabel>
            <div className="prop-two" style={{ marginBottom: 40 }}>
              {/* Left: main quote */}
              <div style={{ padding: '28px', background: 'var(--bg2)', borderTop: '3px solid var(--l1)' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)', fontStyle: 'italic',
                    fontSize: 'clamp(18px, 2.5vw, 24px)', lineHeight: 1.55, marginBottom: 20, color: 'var(--ink)',
                  }}
                >
                  &ldquo;The jeepney is not a transit problem. It is a cultural institution that has been put in the wrong place.&rdquo;
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                  <p>
                    The traditional jeepney does not belong on EDSA, C5, or Roxas Boulevard. It was never
                    designed for highways — mixing it with buses and trucks at speed is where the safety and
                    congestion issues come from.
                  </p>
                  <p style={{ marginTop: 14 }}>
                    Remove it from those roads — not by banning it, but by giving those roads to BRT — and the
                    jeepney finds its natural home: the barangay streets, the narrow collectors, the last-mile
                    corridors where no articulated bus can go.
                  </p>
                </div>
              </div>

              {/* Right: cultural argument */}
              <div style={{ padding: '28px', background: 'var(--l6)', borderTop: '3px solid transparent' }}>
                <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>
                  The Cultural Argument
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(18px, 2.5vw, 22px)',
                    color: 'white', lineHeight: 1.35, marginBottom: 16,
                  }}
                >
                  Celebrate it. Don&apos;t erase it.
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.85, color: 'rgba(255,255,255,0.75)', fontWeight: 300 }}>
                  <p>
                    The jeepney is one of the most recognizable symbols of Filipino identity. The hand-painted
                    murals, the chrome horses, the names of saints along the side — a living folk art tradition
                    born from repurposed WWII vehicles.
                  </p>
                  <p style={{ marginTop: 12 }}>
                    The so-called e-jeepney is a different vehicle entirely — closer to a mini-bus. What the
                    traditional jeepney needs is proper enforcement, safety standards, and route rationalization.
                    Not replacement.
                  </p>
                </div>
              </div>
            </div>

            <div className="prop-three">
              {[
                {
                  h: 'What MBT opposes',
                  b: 'A blanket phaseout that eliminates traditional jeepneys with no acknowledgment of the cultural and economic loss it represents.',
                  tag: 'OPPOSED', tc: 'var(--l2)',
                },
                {
                  h: 'What MBT proposes',
                  b: 'Route rationalization — jeepneys off highways and major arterials, retained as Tier 3 lines on narrow streets where buses cannot operate.',
                  tag: 'SUPPORTED', tc: 'var(--l5)',
                },
                {
                  h: 'On e-jeepneys',
                  b: 'The e-jeepney is not a jeepney — it is a mini-bus in a different body. What traditional jeepneys need is proper safety enforcement and appropriate routing, not forced replacement.',
                  tag: 'REGULATE, DON\'T REPLACE', tc: 'var(--l6)',
                },
              ].map((c) => (
                <div key={c.h} style={{ padding: '24px', background: 'var(--bg2)', borderTop: `3px solid ${c.tc}` }}>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 10 }}>{c.h}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.75, color: 'var(--ink2)', fontWeight: 300, marginBottom: 12 }}>{c.b}</div>
                  <div style={{ ...tag, borderColor: c.tc, color: c.tc }}>{c.tag}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28, padding: '24px 28px', background: 'var(--ink-surface)' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 15, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}>
                Metro Manila&apos;s roads are as creative as its people. There are streets in Cubao, Tondo, and
                Sampaloc where no articulated bus will ever fit. The jeepney was made for those streets.
                Let it work there — celebrated and properly routed — while BRT handles everything it was
                never suited for.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 08 — THE GATEWAYS ─────────────────────────────────────────────── */}
      <section id="gateways" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>08 — Context · Provincial Integration</SecLabel>
            <div className="prop-two" style={{ marginBottom: 48 }}>
              <div>
                <h2 style={{ ...h2Style }}>
                  Provincial buses stop at the gate.<br />MBT takes it from there.
                </h2>
              </div>
              <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                <p>
                  If MBT&apos;s internal network is strong enough, provincial buses no longer need to fight Manila
                  traffic. They stop at a gateway terminal. MBT handles the rest. Seven gateways intercept buses
                  at the Metro Manila boundary — covering every major provincial approach road.
                </p>
              </div>
            </div>

            <div className="gw-grid">
              {[
                { dir: 'NW — Northwestern',  name: 'MacArthur Highway Terminal*',             sub: 'MacArthur Hwy · Metro Manila northern boundary', body: 'Proposed intercept terminal for buses via MacArthur Highway from Bulacan, Pampanga, and Tarlac. Stops buses at the city boundary before penetrating Metro Manila traffic.', conn: 'L11 Yellow — MacArthur Highway Line', color: 'var(--l11)', dark: false },
                { dir: 'N — Northern',       name: 'Valenzuela Gateway Complex',               sub: 'VGC · Paso de Blas, Valenzuela City',            body: 'Built in 2018 for buses from Central and Northern Luzon — Bulacan, Bataan, Pampanga, Pangasinan, Baguio, Ilocos, and Cagayan Valley. Adjacent to the NLEX at Paso de Blas.', conn: 'L1 Yellow — EDSA Line via Balintawak', color: 'var(--l1)', dark: false },
                { dir: 'NNE — N-Northeastern',name: 'Quirino Highway Terminal*',              sub: 'Quirino Hwy · North Caloocan / San Jose del Monte', body: 'Intercepts provincial buses from San Jose del Monte and interior Bulacan via Quirino Highway — before they enter Caloocan.', conn: 'L20 Yellow — Quirino Hwy–Angat Line', color: 'var(--l20)', dark: true },
                { dir: 'NE — Northeastern',  name: 'Sumulong Highway Terminal*',              sub: 'Sumulong Hwy · Antipolo / Marikina boundary',    body: 'Intercept terminal for buses from Antipolo, upland Rizal, and the Sierra Madre corridor. Stops flow at the Metro Manila edge before buses descend into Marikina and Pasig traffic.', conn: 'L6 Blue — Aurora Blvd. Line', color: 'var(--l6)', dark: true },
                { dir: 'SW — Southwestern',  name: 'Parañaque Integrated Terminal Exchange', sub: 'PITX · Dr. A. Santos Ave., Parañaque City',      body: 'Purpose-built intermodal exchange — receiving provincial buses from Cavite, Batangas, and Laguna and redistributing passengers into the metro network. Already operational.', conn: 'L5 Green — Roxas Blvd. northbound to Navotas', color: 'var(--l5)', dark: true },
                { dir: 'S — Southern',       name: 'SM Center Muntinlupa Terminal*',         sub: 'Pan-Philippine Hwy · Muntinlupa City',           body: 'Gateway at the southeastern edge of Metro Manila, intercepting buses from Laguna, Quezon, Bicol, and the rest of the archipelago traveling via the Pan-Philippine Highway.', conn: 'L4 Brown — Main Line', color: 'var(--l4)', dark: true },
                { dir: 'SE — Southeastern',  name: 'Taytay Rotonda Monument Terminal*',      sub: 'Manila East Rd · Taytay, Rizal',                 body: 'Gateway intercepting buses from Taytay, Angono, Binangonan, Cardona, and eastern/coastal Rizal before they enter Pasig and the metro core.', conn: 'L7 Violet — Ortigas Ave. Line', color: 'var(--l7)', dark: true },
              ].map((gw) => (
                <div key={gw.dir} style={{ background: gw.color, padding: '24px' }}>
                  <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: gw.dark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)', marginBottom: 10 }}>{gw.dir}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: gw.dark ? 'white' : 'rgba(0,0,0,0.85)', lineHeight: 1.25, marginBottom: 4 }}>{gw.name}</div>
                  <div style={{ fontSize: 11, color: gw.dark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)', marginBottom: 12 }}>{gw.sub}</div>
                  <div style={{ fontSize: 12, lineHeight: 1.75, color: gw.dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.65)', fontWeight: 300, marginBottom: 14 }}>{gw.body}</div>
                  <div style={{ fontSize: 10, letterSpacing: '0.08em', color: gw.dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)', borderTop: `1px solid ${gw.dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'}`, paddingTop: 10 }}>
                    ↔ {gw.conn}
                  </div>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 20, fontSize: 11, color: 'var(--ink3)' }}>* Proposed terminal. Location and infrastructure subject to planning.</p>
          </FadeIn>
        </div>
      </section>

      {/* ── 09 — DISCUSSION ───────────────────────────────────────────────── */}
      <section id="discussion" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>09 — Personal · From the Author — Carlo I. Corcuera</SecLabel>
            <h2 style={{ ...h2Style, marginBottom: 48 }}>These are my thoughts. Not the proposal&apos;s — mine.</h2>

            <div className="prop-two">
              {/* Left */}
              <div>
                {[
                  {
                    label: 'On urban planning',
                    heading: 'We have been acting like it is the first time. We are not.',
                    body: [
                      'Metro Manila is not the first city to face this problem. Cities around the world have already solved it, or are in the process of solving it. What frustrates me is that we keep acting as if there is no roadmap to follow. There is. We are late, but as the saying goes — it is better late than never.',
                      'We are actually in the right position to make good decisions. The data exists. The case studies exist. Other cities have already made the mistakes so we do not have to.',
                    ],
                  },
                  {
                    label: 'On the car question',
                    heading: 'I do not use public transportation. And that is exactly the problem.',
                    body: [
                      'I will be upfront: I have been working from home ever since. I do not ride public transit daily. But I want to be honest about why — because I think it is the same reason millions of Filipinos opt for private vehicles instead.',
                      'The system was not built for them. Car-centric policy did not just fill the roads with cars — it made public transportation so unreliable that choosing it feels like a sacrifice, not a commute.',
                      'Every Filipino I know who has been to Taipei, Singapore, or Hong Kong has taken the train. Not because they had no choice — but because it worked well enough that they never even thought about driving.',
                    ],
                  },
                ].map((s) => (
                  <div key={s.label} style={{ paddingBottom: 40, marginBottom: 40, borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 12 }}>{s.label}</div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(18px, 2.5vw, 24px)', lineHeight: 1.3, letterSpacing: '-0.01em', marginBottom: 20 }}>{s.heading}</h3>
                    {s.body.map((p, i) => (
                      <p key={i} style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300, marginBottom: i < s.body.length - 1 ? 14 : 0 }}>{p}</p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Right */}
              <div>
                {[
                  {
                    label: 'On government action',
                    heading: 'From 2019 to now — what are the answers, and do they work?',
                    body: [
                      'I ask this genuinely, not as an attack. The NSCR is on its way. The subway ROW issue has been resolved. The North Triangle Common Station — I heard a consortium has been completed. These are real moves and I acknowledge them.',
                      'But for the daily commuter in 2026, the question is still the same: does it work yet? MBT is not a replacement for the subway or the railway. It is a complement — something that can be built and running while the bigger infrastructure takes shape over the next decade.',
                    ],
                  },
                  {
                    label: 'On continuing',
                    heading: 'I would have stopped if the numbers were decreasing. They are not.',
                    body: [
                      'The number of people affected keeps growing. Every time I visit another city and see a functioning transit system, I am reminded of how achievable this actually is. The answer is not complicated: build more subways, build more trains. And if that future arrives — if Metro Manila one day has a complete rail network — then Manila Busway Transit may no longer be necessary.',
                      'I have made peace with that. The goal was never MBT. The goal was always the commuter.',
                    ],
                  },
                ].map((s) => (
                  <div key={s.label} style={{ paddingBottom: 40, marginBottom: 40, borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 12 }}>{s.label}</div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(18px, 2.5vw, 24px)', lineHeight: 1.3, letterSpacing: '-0.01em', marginBottom: 20 }}>{s.heading}</h3>
                    {s.body.map((p, i) => (
                      <p key={i} style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300, marginBottom: i < s.body.length - 1 ? 14 : 0 }}>{p}</p>
                    ))}
                  </div>
                ))}

                {/* Closing quote */}
                <div style={{ padding: '24px', background: 'var(--bg2)', border: '1px solid var(--border)' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 15, color: 'var(--ink)', lineHeight: 1.65, marginBottom: 12 }}>
                    &ldquo;The proposal is not perfect and will never be perfect — it&apos;s just that some things are meant to change, especially for the benefit of the Filipino commuters.&rdquo;
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--ink3)', letterSpacing: '0.1em' }}>From the original 2019 paper</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 10 — ABOUT & ORIGIN ───────────────────────────────────────────── */}
      <section id="about" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel>10 — About · The Origin</SecLabel>
            <div className="prop-two" style={{ marginBottom: 48 }}>
              <div>
                <h2 style={{ ...h2Style, marginBottom: 24 }}>October 25,<br />2019.</h2>
                <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--ink2)', fontWeight: 300 }}>
                  <p>
                    A 19-year-old from Balintawak, Quezon City sat down and started writing. There was no
                    institution behind it, no grant, no title. There wasn&apos;t even a name for what this was yet.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    The first paper covered a single corridor — EDSA, from Andres Bonifacio Shrine in Caloocan
                    to the Mall of Asia in Pasay. It was called &ldquo;Bus Transit System&rdquo; at first. Then
                    &ldquo;Metro Busway Transit.&rdquo; The acronym MBT was born early and never left.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    In June 2020, the EDSA Busway launched — a dedicated median lane, proper boarding stations,
                    one operator per route. The Yellow Line concept, written in 2019, was now operating.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    The network grew from there. What started as one line became seven main BRT corridors,
                    each with underlying feeder routes reaching into the barangays. By 2025–2026, the full
                    name sharpened: Metro became Manila. Same three letters. More precise home.
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div style={{ border: '1px solid var(--border)' }}>
                {[
                  { date: 'Oct 2019', title: 'The first paper.', body: 'Written at home in Balintawak, Quezon City. A Yellow Line concept for EDSA. No institution, no name yet.' },
                  { date: '2019',     title: 'A name takes shape.', body: '"Bus Transit System" evolves into "Metro Busway Transit." The MBT acronym is born.' },
                  { date: 'Jun 2020', title: 'The proof arrives.', body: 'The EDSA Busway launches — dedicated median lane, proper stations, one operator. The Yellow Line concept, now operating.' },
                  { date: '2019–2024',title: 'The network grows.', body: 'One corridor expands into 7 main BRT lines and 73+ feeder routes covering Metro Manila.' },
                  { date: '2025–2026',title: 'Manila Busway Transit.', body: 'Metro becomes Manila. Same MBT acronym, sharper identity. Version 4 — live at mbt.ph.' },
                ].map((row) => (
                  <div key={row.date} className="timeline-row">
                    <div style={{ fontSize: 11, color: 'var(--ink3)', paddingTop: 4, flexShrink: 0 }}>{row.date}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 6 }}>{row.title}</div>
                      <div style={{ fontSize: 13, lineHeight: 1.75, color: 'var(--ink2)', fontWeight: 300 }}>{row.body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Author card */}
            <div style={{ background: 'var(--bg2)', padding: '28px', borderLeft: '4px solid var(--l2)', marginBottom: 32 }}>
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Carlo I. Corcuera</div>
              <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 12 }}>Citizen · Transit Advocate · Developer</div>
              <div>
                <a href="mailto:carlo@mbt.ph" style={{ fontSize: 14, color: 'var(--l6)', textDecoration: 'none' }}>carlo@mbt.ph</a>
                <span style={{ fontSize: 14, color: 'var(--ink3)', margin: '0 12px' }}>·</span>
                <a href="https://mbt.ph" style={{ fontSize: 14, color: 'var(--l6)', textDecoration: 'none' }}>mbt.ph</a>
              </div>
            </div>

            <div className="prop-three">
              {[
                { h: 'No political colors.', b: 'This proposal has no party affiliation, no government backing, and no corporate sponsor.' },
                { h: 'No institutional agenda.', b: 'MBT is not written to point fingers or shame any agency. It is a call for discussion and timely action.' },
                { h: 'Just the 14 million.', b: 'Filipino love for this city — and for every commuter moving through it every day — is the only agenda.' },
              ].map((c) => (
                <div key={c.h} style={{ padding: '24px', background: 'var(--bg2)', borderTop: '3px solid var(--border)' }}>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>{c.h}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.75, color: 'var(--ink2)', fontWeight: 300 }}>{c.b}</div>
                </div>
              ))}
            </div>

            {/* AI disclosure */}
            <div style={{ marginTop: 32, padding: '20px 24px', border: '1px solid var(--border)', fontSize: 12, lineHeight: 1.85, color: 'var(--ink3)', fontWeight: 300 }}>
              Built with AI assistance — Claude (Anthropic) for research synthesis, writing, and design; ChatGPT (OpenAI) for 2023 research phase. All ideas, route planning, network logic, and every strategic position are the author&apos;s own. AI assisted with language and structure — not with the thinking.
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── DISCLAIMER & SOURCES ──────────────────────────────────────────── */}
      <section id="sources" style={{ background: 'var(--ink-surface)' }}>
        <div className="prop-wrap" style={{ padding: '72px 40px 80px' }}>
          <FadeIn>
            <SecLabel dark>Disclaimer — Living Document</SecLabel>

            <div className="prop-two" style={{ marginBottom: 56 }}>
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)', fontStyle: 'italic',
                    fontSize: 'clamp(24px, 4vw, 36px)', color: 'white', lineHeight: 1.25, letterSpacing: '-0.01em',
                  }}
                >
                  This proposal is a starting point, not a final answer.
                </h2>
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.9, color: 'rgba(255,255,255,0.55)', fontWeight: 300 }}>
                <p>
                  All routes, corridors, and line designations are proposals subject to revision. Routes may
                  be added, modified, or removed depending on actual commuter demand, road conditions,
                  right-of-way constraints, and the evolving needs of Metro Manila&apos;s residents.
                </p>
                <p style={{ marginTop: 16 }}>
                  This plan was built from observation, research, and citizen-level analysis — not from
                  engineering surveys or official feasibility studies. Any actual implementation would require
                  rigorous technical study, public consultation, and formal planning processes.
                </p>
                <p style={{ marginTop: 16 }}>
                  The commuter is at the center of this proposal. If the data says a route should move, it
                  moves. If the people say a corridor is missing, it gets added. This network belongs to Metro
                  Manila — and Metro Manila will always have the final say.
                </p>
                <div
                  style={{
                    marginTop: 24, padding: '16px 20px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontSize: 12, color: 'rgba(255,255,255,0.35)',
                  }}
                >
                  For research and advocacy purposes only. Not for sale. Not for political use.
                  Version 4 · 2026 · Carlo I. Corcuera · carlo@mbt.ph · mbt.ph
                </div>
              </div>
            </div>

            {/* Sources */}
            <div>
              <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 28, display: 'flex', alignItems: 'center', gap: 14 }}>
                Sources Cited <span style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)', display: 'block' }} />
              </div>
              {SOURCES.map((s) => (
                <div key={s.n} className="source-row" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', flexShrink: 0, paddingTop: 2 }}>[{s.n}]</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>{s.label}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 1.65, fontWeight: 300 }}>{s.body}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Footer cap */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            padding: '40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 32, color: 'white', letterSpacing: '-0.03em', lineHeight: 1 }}>MBT</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 6, letterSpacing: '0.05em' }}>Manila Busway Transit · mbt.ph</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>Connecting every Juan, wherever in Metro Manila.</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)' }}>Conceived 2019 · Version 4 · 2026</div>
          </div>
        </div>
      </section>
    </>
  );
}
