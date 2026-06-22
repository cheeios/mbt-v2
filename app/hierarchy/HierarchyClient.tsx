'use client';

import { useEffect, useRef, useState } from 'react';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { h2Style, bodyTextStyle } from '@/lib/page-styles';

const PNR_DEFUNCT = [
  { name: 'Tutaban', yop: 1892 },
  { name: 'Blumentritt', yop: 1905 },
  { name: 'Alabang', yop: 1908 },
  { name: 'Pasay Road', yop: 1970 },
  { name: 'EDSA', yop: 1970 },
  { name: 'Nichols', yop: 1970 },
  { name: 'FTI', yop: 1970 },
  { name: 'Bicutan', yop: 1970 },
  { name: 'Sucat', yop: 1970 },
  { name: 'Laon Laan', yop: 1970 },
  { name: 'Espana', yop: 1970 },
  { name: 'Santa Mesa', yop: 1970 },
  { name: 'Pandacan', yop: 1970 },
  { name: 'Paco', yop: 1970 },
  { name: 'San Andres', yop: 1970 },
  { name: 'Vito Cruz', yop: 1975 },
];

type ActiveSt = { name: string; yop: number; line: string; transfer?: string; outsideMM?: boolean };

const ACTIVE_STATIONS: ActiveSt[] = [
  { name: 'Central Terminal', yop: 1984, line: 'LRT1' },
  { name: 'United Nations', yop: 1984, line: 'LRT1' },
  { name: 'Pedro Gil', yop: 1984, line: 'LRT1' },
  { name: 'Quirino', yop: 1984, line: 'LRT1' },
  { name: 'Vito Cruz', yop: 1984, line: 'LRT1' },
  { name: 'Gil Puyat', yop: 1984, line: 'LRT1' },
  { name: 'Libertad', yop: 1984, line: 'LRT1' },
  { name: 'EDSA', yop: 1984, line: 'LRT1', transfer: 'MRT3' },
  { name: 'Baclaran', yop: 1984, line: 'LRT1' },
  { name: 'Monumento', yop: 1985, line: 'LRT1' },
  { name: '5th Avenue', yop: 1985, line: 'LRT1' },
  { name: 'R. Papa', yop: 1985, line: 'LRT1' },
  { name: 'Abad Santos', yop: 1985, line: 'LRT1' },
  { name: 'Blumentritt', yop: 1985, line: 'LRT1' },
  { name: 'Tayuman', yop: 1985, line: 'LRT1' },
  { name: 'Bambang', yop: 1985, line: 'LRT1' },
  { name: 'Doroteo Jose', yop: 1985, line: 'LRT1', transfer: 'LRT2' },
  { name: 'Carriedo', yop: 1985, line: 'LRT1' },
  { name: 'North Avenue', yop: 1999, line: 'MRT3' },
  { name: 'Quezon Avenue', yop: 1999, line: 'MRT3' },
  { name: 'GMA-Kamuning', yop: 1999, line: 'MRT3' },
  { name: 'Araneta Center-Cubao', yop: 1999, line: 'MRT3', transfer: 'LRT2' },
  { name: 'Santolan-Annapolis', yop: 1999, line: 'MRT3' },
  { name: 'Ortigas', yop: 1999, line: 'MRT3' },
  { name: 'Shaw Boulevard', yop: 1999, line: 'MRT3' },
  { name: 'Boni', yop: 1999, line: 'MRT3' },
  { name: 'Guadalupe', yop: 1999, line: 'MRT3' },
  { name: 'Buendia', yop: 1999, line: 'MRT3' },
  { name: 'Ayala', yop: 2000, line: 'MRT3' },
  { name: 'Magallanes', yop: 2000, line: 'MRT3' },
  { name: 'Taft Avenue', yop: 2000, line: 'MRT3', transfer: 'LRT1' },
  { name: 'Araneta Center-Cubao', yop: 2003, line: 'LRT2', transfer: 'MRT3' },
  { name: 'Anonas', yop: 2003, line: 'LRT2' },
  { name: 'Katipunan', yop: 2003, line: 'LRT2' },
  { name: 'Santolan', yop: 2003, line: 'LRT2' },
  { name: 'Recto', yop: 2004, line: 'LRT2' },
  { name: 'Legarda', yop: 2004, line: 'LRT2' },
  { name: 'Pureza', yop: 2004, line: 'LRT2' },
  { name: 'V. Mapa', yop: 2004, line: 'LRT2' },
  { name: 'J. Ruiz', yop: 2004, line: 'LRT2' },
  { name: 'Gilmore', yop: 2004, line: 'LRT2' },
  { name: 'Betty Go-Belmonte', yop: 2004, line: 'LRT2' },
  { name: 'Fernando Poe Jr.', yop: 2010, line: 'LRT1' },
  { name: 'Balintawak', yop: 2010, line: 'LRT1' },
  { name: 'Marikina-Pasig', yop: 2021, line: 'LRT2' },
  { name: 'Antipolo', yop: 2021, line: 'LRT2', outsideMM: true },
  { name: 'Redemptorist-ASEANA', yop: 2024, line: 'LRT1' },
  { name: 'MIA Road', yop: 2024, line: 'LRT1' },
  { name: 'PITX', yop: 2024, line: 'LRT1' },
  { name: 'Ninoy Aquino Avenue', yop: 2024, line: 'LRT1' },
  { name: 'Dr. Santos', yop: 2024, line: 'LRT1' },
];

type PendingSt = { name: string; yop: number; line: string; transfer?: string; outsideMM?: boolean };

const PENDING_STATIONS: PendingSt[] = [
  { name: 'North EDSA', yop: 2027, line: 'MRT7' },
  { name: 'Mindanao Avenue', yop: 2027, line: 'MRT7' },
  { name: 'Quirino Highway', yop: 2027, line: 'MRT7' },
  { name: 'Sacred Heart', yop: 2027, line: 'MRT7' },
  { name: 'Quezon Memorial Circle', yop: 2027, line: 'MRT7' },
  { name: 'University Avenue', yop: 2027, line: 'MRT7' },
  { name: 'Tandang Sora', yop: 2027, line: 'MRT7' },
  { name: 'Don Antonio', yop: 2027, line: 'MRT7' },
  { name: 'Batasan', yop: 2027, line: 'MRT7' },
  { name: 'Manggahan', yop: 2027, line: 'MRT7' },
  { name: 'Dona Carmen', yop: 2027, line: 'MRT7' },
  { name: 'Regalado', yop: 2027, line: 'MRT7' },
  { name: 'Tala', yop: 2028, line: 'MRT7' },
  { name: 'San Jose Del Monte', yop: 2028, line: 'MRT7', outsideMM: true },
  { name: 'East Valenzuela', yop: 2029, line: 'MMSP' },
  { name: 'Quirino Highway', yop: 2029, line: 'MMSP' },
  { name: 'Tandang Sora', yop: 2029, line: 'MMSP' },
  { name: 'North Avenue', yop: 2029, line: 'MMSP' },
  { name: 'Quezon Avenue', yop: 2029, line: 'MMSP' },
  { name: 'East Avenue', yop: 2029, line: 'MMSP' },
  { name: 'Anonas', yop: 2029, line: 'MMSP' },
  { name: 'Katipunan (Camp Aguinaldo)', yop: 2029, line: 'MMSP' },
  { name: 'Ortigas', yop: 2029, line: 'MMSP' },
  { name: 'Las Pinas', yop: 2031, line: 'LRT1' },
  { name: 'Zapote', yop: 2031, line: 'LRT1', outsideMM: true },
  { name: 'Niog', yop: 2031, line: 'LRT1', outsideMM: true },
  { name: 'Shaw Boulevard', yop: 2032, line: 'MMSP' },
  { name: 'Kalayaan Avenue', yop: 2032, line: 'MMSP' },
  { name: 'Bonifacio Global City', yop: 2032, line: 'MMSP' },
  { name: 'Lawton East', yop: 2032, line: 'MMSP' },
  { name: 'Senate-DepEd', yop: 2032, line: 'MMSP' },
  { name: 'NAIA Terminal 3', yop: 2032, line: 'MMSP' },
  { name: 'FTI', yop: 2032, line: 'MMSP' },
  { name: 'Bicutan', yop: 2032, line: 'MMSP' },
];

function withYopSpan<T extends { yop: number }>(arr: T[]): (T & { showYop: boolean; yopSpan: number })[] {
  return arr.map((s, i) => {
    if (i > 0 && s.yop === arr[i - 1].yop) return { ...s, showYop: false, yopSpan: 1 };
    let span = 1;
    while (i + span < arr.length && arr[i + span].yop === s.yop) span++;
    return { ...s, showYop: true, yopSpan: span };
  });
}

function lineAccent(line: string): string {
  switch (line) {
    case 'LRT1': return '#F6CF2B';
    case 'LRT2': return '#7B2D8B';
    case 'MRT3': return '#1E5FA8';
    case 'MRT7': return '#2D9E5F';
    case 'MMSP': return '#2C4FA3';
    default: return 'transparent';
  }
}

function lineRowBg(line: string): string {
  switch (line) {
    case 'LRT1': return 'rgba(246, 207, 43, 0.09)';
    case 'LRT2': return 'rgba(123, 45, 139, 0.07)';
    case 'MRT3': return 'rgba(30, 95, 168, 0.07)';
    case 'MRT7': return 'rgba(45, 158, 95, 0.07)';
    case 'MMSP': return 'rgba(44, 79, 163, 0.08)';
    default: return 'transparent';
  }
}

export default function HierarchyClient() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [redActive, setRedActive] = useState(false);
  const [greenActive, setGreenActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          t1 = setTimeout(() => setRedActive(true), 8000);
          t2 = setTimeout(() => setGreenActive(true), 12000);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const redSpan: React.CSSProperties = {
    backgroundColor: redActive ? 'var(--highlight-bg)' : 'transparent',
    color: redActive ? 'var(--highlight-color)' : 'inherit',
    fontStyle: 'italic',
    padding: '0 2px',
    transition: 'background-color 0.7s ease, color 0.7s ease',
  };

  const greenSpan: React.CSSProperties = {
    backgroundColor: greenActive ? 'var(--highlight-bg-green)' : 'transparent',
    color: greenActive ? 'var(--highlight-color-green)' : 'inherit',
    fontStyle: 'italic',
    padding: '0 2px',
    transition: 'background-color 0.7s ease, color 0.7s ease',
  };

  const redFill: React.CSSProperties = {
    fill: redActive ? 'var(--highlight-bg)' : 'transparent',
    transition: 'fill 0.7s ease',
  };

  const greenFill: React.CSSProperties = {
    fill: greenActive ? 'var(--highlight-bg-green)' : 'transparent',
    transition: 'fill 0.7s ease',
  };

  return (
    <>
      <PageHeader
        group="The Issue"
        prev={{ label: 'The Problem', href: '/problem' }}
        next={{ label: 'LTFRB', href: '/ltfrb' }}
      />

      <section style={{ background: 'var(--white)' }}>
        <div
          ref={sectionRef}
          style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}
        >
          <SecLabel>Figure 1.1 — The Hierarchy of Movement</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}
          >
            {/* ── Pyramid ── */}
            <div>
              <svg width="100%" viewBox="0 0 400 430" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <style>{`.ht{font-family:Georgia,serif;font-style:italic;fill:var(--ink);text-anchor:middle;dominant-baseline:central;}`}</style>
                </defs>

                {/* Tier 1 — Rail (static) */}
                <polygon points="20,20 380,20 340,78 60,78" fill="var(--ink)" opacity="0.07" />
                <line x1="20" y1="20" x2="380" y2="20" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="20" y1="20" x2="60" y2="78" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="380" y1="20" x2="340" y2="78" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="60" y1="78" x2="340" y2="78" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="49" fontSize="11">
                  Rail System | LRT 1, LRT 2, MRT 3, MRT 7, PNR
                </text>

                {/* Tier 2 — Bus System (GREEN highlight) */}
                <polygon points="60,78 340,78 305,133 95,133" style={greenFill} />
                <line x1="60" y1="78" x2="95" y2="133" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="340" y1="78" x2="305" y2="133" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="95" y1="133" x2="305" y2="133" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="106" fontSize="11" style={{ fill: 'var(--highlight-color-green)' }}>
                  Bus System | City Buses, Provincial Buses
                </text>

                {/* Tier 3 — UV Express / Jeepney (RED highlight) */}
                <polygon points="95,133 305,133 272,186 128,186" style={redFill} />
                <line x1="95" y1="133" x2="128" y2="186" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="305" y1="133" x2="272" y2="186" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="128" y1="186" x2="272" y2="186" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="160" fontSize="11">
                  UV Express, Jeepney
                </text>

                {/* Tier 4 — TNVS / Private Vehicles (RED highlight) */}
                <polygon points="128,186 272,186 241,238 159,238" style={redFill} />
                <line x1="128" y1="186" x2="159" y2="238" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="272" y1="186" x2="241" y2="238" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="159" y1="238" x2="241" y2="238" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="212" fontSize="10">
                  TNVS Cars, Taxi, Private Vehicles
                </text>

                {/* Tier 5 — Tricycle / Motorcycle (RED highlight) */}
                <polygon points="159,238 241,238 214,302 186,302" style={redFill} />
                <line x1="159" y1="238" x2="186" y2="302" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="241" y1="238" x2="214" y2="302" stroke="var(--ink)" strokeWidth="1.5" />
                <line x1="186" y1="302" x2="214" y2="302" stroke="var(--ink)" strokeWidth="1" />
                <text className="ht" x="200" y="263" fontSize="10">
                  Tricycle, Motorcycle, Habal-habal
                </text>

                {/* Tier 6 — Bike / Walk (static) */}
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

            {/* ── Text ── */}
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
                    Today, Metro Manila allocates its roads in reverse.{' '}
                    <span style={redSpan}>
                      Private vehicles — which sit in the middle tiers — occupy the vast majority
                      of road width.
                    </span>{' '}
                    Rail and bus, the top two tiers, are squeezed into what remains.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    MBT does not propose eliminating private vehicles.{' '}
                    <span style={greenSpan}>
                      It proposes correcting the allocation — giving the highest-capacity modes
                      the road priority they need to actually function at capacity.
                    </span>{' '}
                    <em style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
                      One BRT lane moves more people than four car lanes.
                    </em>
                  </p>
                </div>
              </FadeIn>

              {/* Stats */}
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

      {/* ── Figure 1.2: Railway Stations ── */}
      <section>
        <div style={{ padding: '60px 40px 80px', maxWidth: 1100, margin: '0 auto' }}>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            {/* LEFT: Essay */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p><span style={{ float: 'left', fontSize: 67, lineHeight: 0.78, paddingRight: 6, marginTop: 4, fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}>O</span>pening different social media platforms that relate to public transportation, it is easy to spot-on that even any Juan Dela Cruz out there knows the real solutions in Metro Manila&apos;s traffic problems; often you would see comments like, &ldquo;build more trains&rdquo;, &ldquo;create more subways&rdquo;, &ldquo;start supporting railways&rdquo;. Right? Because indeed this is the reality for almost all successful cities out there. The question is, why can&apos;t we do it in Manila, right?</p>
              <p style={{ marginTop: 14 }}>The table <span className="inline [@media(max-width:960px)]:hidden">on the right</span><span className="hidden [@media(max-width:960px)]:inline">below</span> showcases the live count of the &ldquo;active&rdquo; and &ldquo;pending&rdquo; railway stations in Metro Manila. Together in the table includes other crucial information like the year of its operability and where it connects to other railway systems. As you can see, there was a spike in the number of stations during the late 1990&apos;s and around 84&apos; to 85&apos; &mdash; where, Metro Manila was once held the first city to have a rapid transit service in Southeast Asia. Wow! Upon celebrating the new millennium, Metro Manila was already about to have 31 stations (upon the completion of MRT3).</p>
              <p style={{ marginTop: 14 }}>This number increases up to 42 total stations including the LRT2 that happens during the early 2000&apos;s. Even up to the late 2010&apos;s, Metro Manila was able to inaugurate two more additional stations for LRT1, thus increasing the total active stations in Metro Manila, up to 44 stations.</p>
              <p style={{ marginTop: 14 }}>But for almost a decade, no stations were inaugurated. No additional stations were built, nothing increased in terms of railway stations, only an increase in population. In a past survey from Philippine Statistics Authority, Metro Manila had a total population of 11 million people during 2010.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup> Mind you, in 2010, 11 million people were using 44 rail stations.</p>
              <p style={{ marginTop: 14 }}>A question of why, right? Why does nothing happen? Why were no trains built?</p>
              <p style={{ marginTop: 14 }}>Right-of-way issue, lack of funding, no political will. Many more, actually. One joke that I can write about this, is that &mdash; in Metro Manila, it takes an administration to plan a line (Aquino Administration), it takes another administration to build the line (Duterte Administration), it takes another administration to open its partial operability (hopefully Marcos Administration), and another administration to complete the whole line (another administration). Alone, it takes four administrations to just complete a 22 km rail line. Is it funny? To some, yes, but to every Juan Dela Cruz, it&apos;s an obvious &ldquo;no&rdquo;.</p>
              <p style={{ marginTop: 14 }}>But we have to be optimistic, right? Be hopeful? Because as of writing this, two more stations were added in LRT2 lines, and four more stations were added for LRT1, thus increasing the total active railway stations up-to 51 stations.</p>
              <p style={{ marginTop: 14 }}>Hopefully if the estimates are correct, we will have a common station in 2027, 12 more stations in the same year (MRT7) and 2 more in 2028 (MRT7), and 9 more stations for 2029 (MMSP), 3 more stations for LRT1 extension in year 2031 and an additional 8 more stations in 2032 (MMSP).<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[6]</sup> Again, only if the estimates are correct. To top it all up, NSCR will increase the number of stations in Metro Manila to even more than 15 stations once completed. This alone can increase the number of &ldquo;active&rdquo; stations in Metro Manila from 51 today to 101 stations, hopefully. Big Long Overdue Wow!</p>
              <p style={{ marginTop: 14 }}>But the question is, is 101 stations enough already? Is it fine? Is 101 the new number?</p>
              <p style={{ marginTop: 14 }}>Let me present to you four other cities that might be crucial in answering this question. In doing this quest to answer the 101 question, we will utilize three crucial points: &ldquo;area/land mass (A)&rdquo;, &ldquo;population (P)&rdquo;, and &ldquo;number of railway stations (NRS)&rdquo;. These three constructs are enough, hopefully enough to answer this question.</p>
              <p style={{ marginTop: 14 }}>Let&apos;s start first with Seoul, South Korea. It&apos;s <strong>A&nbsp;=&nbsp;605.21&nbsp;km&sup2;, P&nbsp;=&nbsp;9.7 million, and NRS&nbsp;=&nbsp;338</strong><sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[2]</sup>. Now, given these data, let&apos;s pull some facts about our beloved capital, Metro Manila*, <strong>A&nbsp;=&nbsp;636&nbsp;km&sup2;, P&nbsp;=&nbsp;14 million, and NRS&nbsp;=&nbsp;51</strong><sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup>. Now, let&apos;s dissect these numbers.</p>
              <p style={{ marginTop: 6, fontSize: 11, color: 'var(--ink3)', fontStyle: 'italic' }}>*We will use Metro Manila, and not Manila. Metro Manila is composed of 17 LGU&apos;s. While Manila is, City of Manila.</p>
              <p style={{ marginTop: 14 }}>In terms of area (A), Metro Manila is relatively larger than Seoul. In terms of population (P), Metro Manila is relatively larger too, and in terms of NRS, Seoul is relatively thrice the number of Metro Manila.</p>
              <p style={{ marginTop: 14 }}>Question now, do we really need it? 300 stations to be built in Metro Manila?</p>
              <p style={{ marginTop: 14, marginLeft: 24, paddingLeft: 16, borderLeft: '2px solid var(--border)', fontStyle: 'italic' }}>Well this is why we will bring four cities, right? Not just one?</p>
              <p style={{ marginTop: 14 }}>Let&apos;s continue it with Singapore, Singapore. In SG, it&apos;s <strong>A&nbsp;=&nbsp;700&nbsp;km&sup2;, P&nbsp;=&nbsp;5.9 million, and NRS&nbsp;=&nbsp;143</strong><sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup>, another city worthy to mention is Taipei Metro Area, in Taipei Metro Area it&apos;s <strong>A&nbsp;=&nbsp;2,457&nbsp;km&sup2;, P&nbsp;=&nbsp;7.0 million, and NRS&nbsp;=&nbsp;131</strong><sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[4]</sup>. Let&apos;s continue dissecting these two cities.</p>
              <p style={{ marginTop: 14 }}>Upon seeing these figures, it is quite relatively easy to spot that the drastic number of railway stations is only about 130&ndash;140 stations only. Which is somehow much closer to 101 in terms of the active stations that we will have in Metro Manila and way lower than the 300+ stations of Seoul.</p>
              <p style={{ marginTop: 14 }}>One thing that separates Metro Manila from these cities are its people. People are more disciplined. Joke. The thing that separates Metro Manila is the land size of these two cities. We can easily observe that the number of stations for railways is not relatively needed to be a lot in terms of area. Since these cities are bigger than Seoul yet much lower in NRS.</p>
              <p style={{ marginTop: 14 }}>So there is hope. Hope, not the cigarette brand but hope that Metro Manila is still on its way to finding the right NRS.</p>
              <p style={{ marginTop: 14 }}>Another elephant in the room is the &ldquo;Population&rdquo;. As these cities are obviously much lower than the population of Metro Manila. One city that is relatively close to serving 14 million is Tokyo Metropolis. One thing about Tokyo Metropolis is, its <strong>NRS is around 882</strong><sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[5]</sup>. Yes, 882 NRS.</p>
              <p style={{ marginTop: 14 }}>Well, I guess that&apos;s where I surrender my case.</p>
              <p style={{ marginTop: 14 }}>If indeed we believe the &ldquo;build more trains&rdquo;, &ldquo;start building subways&rdquo;, are the real answer to this long overdue question of Metro Manila&apos;s traffic then we might not even be alive as to when Metro Manila can finally acquire these NRS based on these cities mentioned alone.</p>
              <p style={{ marginTop: 14 }}>&ldquo;Expand BRT&rdquo;, &ldquo;Connect People&rdquo;, and &ldquo;Prioritize Mass Transportation&rdquo;, these have been the core arguments of Manila Busway Transit, that indeed the bus system should be taken a look at too. The Hierarchy of Movement does not lie, whatever problem we have in traffic right now is presented thoroughly in that diagram.</p>
              <p style={{ marginTop: 14 }}>Keep flooding your streets with the middle tiers of the Hierarchy of Movement and you&apos;ll have exactly what we have right now. But prioritise the ones that move people more, then it would be more convenient moving the rest of the 14 million people, even higher if properly planned.</p>
              <p style={{ marginTop: 14 }}>Again, building of railways is not an overnight thing, and it will never be but the lives of ever Filipino commuters lies within the system that we creates for them.</p>
            </div>

            {/* RIGHT: Station Table */}
            <div style={{ fontFamily: '"Times New Roman", Times, serif', color: 'var(--ink)' }}>
              <SecLabel>Figure 1.2 — Railway Stations of Metro Manila</SecLabel>
              <div style={{ display: 'flex', gap: 24, marginBottom: 16, fontSize: 13, marginTop: 12 }}>
                <span><strong>51</strong> Active</span>
                <span><strong>34</strong> Pending</span>
                <span><strong>+15</strong> NSCR w/in MM</span>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderTop: '2px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
                    <th style={{ textAlign: 'left', padding: '4px 4px', width: 28, fontWeight: 700 }}>#</th>
                    <th style={{ textAlign: 'left', padding: '4px 4px', fontWeight: 700 }}>Station</th>
                    <th style={{ textAlign: 'left', padding: '4px 4px', width: 42, fontWeight: 700 }}>Line</th>
                    <th style={{ textAlign: 'right', padding: '4px 4px', width: 42, fontWeight: 700 }}>YOP</th>
                    <th style={{ textAlign: 'left', padding: '4px 8px', fontWeight: 700 }}>Transfers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={5} style={{ padding: '6px 4px 3px', fontWeight: 700, fontStyle: 'italic', borderBottom: '1px solid var(--border)', color: 'var(--ink3)' }}>
                      PNR — Historical (Defunct)
                    </td>
                  </tr>
                  {withYopSpan(PNR_DEFUNCT).map((s, i) => (
                    <tr key={`pnr-${i}`} style={{ borderBottom: '1px solid var(--border)', color: 'var(--ink3)' }}>
                      <td style={{ padding: '3px 4px', textDecoration: 'line-through' }}>{i + 1}</td>
                      <td style={{ padding: '3px 4px', textDecoration: 'line-through' }}>{s.name}</td>
                      <td style={{ padding: '3px 4px' }}>PNR</td>
                      {s.showYop && <td style={{ padding: '3px 4px', textAlign: 'right', verticalAlign: 'middle' }} rowSpan={s.yopSpan}>{s.yop}</td>}
                      <td style={{ padding: '3px 8px' }} />
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={5} style={{ padding: '6px 4px 3px', fontWeight: 700, fontStyle: 'italic', borderBottom: '1px solid var(--border)' }}>
                      Active Stations — 51
                    </td>
                  </tr>
                  {withYopSpan(ACTIVE_STATIONS).map((s, i) => (
                    <tr key={`active-${i}`} style={{ borderBottom: '1px solid var(--border)', backgroundColor: lineRowBg(s.line) }}>
                      <td style={{ padding: '3px 4px', borderLeft: `3px solid ${lineAccent(s.line)}`, color: 'var(--ink3)' }}>{i + 1}</td>
                      <td style={{ padding: '3px 4px' }}>{s.name}{s.outsideMM ? <sup>**</sup> : ''}</td>
                      <td style={{ padding: '3px 4px', color: 'var(--ink3)' }}>{s.line}</td>
                      {s.showYop && <td style={{ padding: '3px 4px', textAlign: 'right', color: 'var(--ink3)', verticalAlign: 'middle' }} rowSpan={s.yopSpan}>{s.yop}</td>}
                      <td style={{ padding: '3px 8px', color: 'var(--ink3)' }}>{s.transfer ?? ''}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={5} style={{ padding: '6px 4px 3px', fontWeight: 700, fontStyle: 'italic', borderBottom: '1px solid var(--border)' }}>
                      Common Station Hub — 2027
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '3px 4px', color: 'var(--ink3)' }}>—</td>
                    <td style={{ padding: '3px 4px' }}>Common Station</td>
                    <td style={{ padding: '3px 4px', color: 'var(--ink3)' }}>Hub</td>
                    <td style={{ padding: '3px 4px', textAlign: 'right', color: 'var(--ink3)' }}>2027</td>
                    <td style={{ padding: '3px 8px', color: 'var(--ink3)' }}>LRT1, MRT3, MRT7</td>
                  </tr>
                  <tr>
                    <td colSpan={5} style={{ padding: '6px 4px 3px', fontWeight: 700, fontStyle: 'italic', borderBottom: '1px solid var(--border)', color: 'var(--ink3)' }}>
                      Pending Stations — 34 (estimated)
                    </td>
                  </tr>
                  {withYopSpan(PENDING_STATIONS).map((s, i) => (
                    <tr key={`pending-${i}`} style={{ borderBottom: '1px solid var(--border)', color: 'var(--ink3)', backgroundColor: lineRowBg(s.line) }}>
                      <td style={{ padding: '3px 4px', borderLeft: `3px solid ${lineAccent(s.line)}` }}>{52 + i}*</td>
                      <td style={{ padding: '3px 4px' }}>{s.name}{s.outsideMM ? <sup>**</sup> : ''}</td>
                      <td style={{ padding: '3px 4px' }}>{s.line}</td>
                      {s.showYop && <td style={{ padding: '3px 4px', textAlign: 'right', verticalAlign: 'middle' }} rowSpan={s.yopSpan}>{s.yop}</td>}
                      <td style={{ padding: '3px 8px' }}>{s.transfer ?? ''}</td>
                    </tr>
                  ))}
                  <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--ink3)' }}>
                    <td style={{ padding: '4px' }}>+15</td>
                    <td colSpan={4} style={{ padding: '4px', fontStyle: 'italic' }}>
                      NSCR stations within Metro Manila (pending, unnumbered)
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={5} style={{ padding: '8px 4px 0', fontSize: 11, color: 'var(--ink3)', fontStyle: 'italic' }}>
                      * Pending &nbsp;&middot;&nbsp; ** Outside Metro Manila boundary
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ── References ── */}
          <div style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid var(--border)', fontFamily: '"Times New Roman", Times, serif', fontSize: 11, lineHeight: 1.8, color: 'var(--ink3)' }}>
            <p style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 10 }}>References</p>
            <p>[1] Philippine Statistics Authority (PSA) — Highlights of the National Capital Region (NCR) Population, 2024 Census of Population. <a href="https://psa.gov.ph/content/highlights-national-capital-region-ncr-population-2024-census-population-2024-popcen" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>psa.gov.ph</a></p>
            <p style={{ marginTop: 4 }}>[2] Seoul Metropolitan Government — Population &amp; City Statistics. Seoul Metro official website. <a href="https://english.seoul.go.kr/seoul-views/meaning-of-seoul/4-population/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>english.seoul.go.kr</a> · <a href="https://www.seoulmetro.co.kr/en/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>seoulmetro.co.kr</a></p>
            <p style={{ marginTop: 4 }}>[3] Land Transport Authority (LTA), Singapore — Rail Network. <a href="https://www.lta.gov.sg/content/ltagov/en/getting_around/public_transport/rail_network.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>lta.gov.sg</a></p>
            <p style={{ marginTop: 4 }}>[4] Taipei Rapid Transit Corporation (TRTC) — Network Overview. <a href="https://english.metro.taipei/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>english.metro.taipei</a></p>
            <p style={{ marginTop: 4 }}>[5] Tokyo Metro official website · Tokyo Metropolitan Bureau of Transportation · Tokyo Metropolitan Government. <a href="https://www.tokyometro.jp/en/index.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>tokyometro.jp</a> · <a href="https://www.kotsu.metro.tokyo.jp/eng/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>kotsu.metro.tokyo.jp</a></p>
            <p style={{ marginTop: 4 }}>[6] Department of Transportation (DOTr), Philippines — MRT-7, Metro Manila Subway (MMSP), LRT-1 Cavite Extension, and NSCR target dates. GMA News (DOTr official statement on MRT-7). Congressional Policy and Budget Research Department, Discussion Paper 2025-06 (Common Station). <a href="https://dotr.gov.ph" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>dotr.gov.ph</a> · <a href="https://cpbrd.congress.gov.ph/wp-content/uploads/2025/05/DP2025-06-FULL-SPEED-AHEAD-REVITALIZING-THE-PHILIPPINE-RAIL-TRANSPORT-SYSTEM-final.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>cpbrd.congress.gov.ph</a></p>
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
