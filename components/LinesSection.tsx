'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { LINES } from '@/data/lines';

export default function LinesSection() {
  const [activeDetail, setActiveDetail] = useState<number | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const toggleLine = (id: number) => {
    setActiveDetail((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (activeDetail !== null && detailRef.current) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    }
  }, [activeDetail]);

  const activeLine = LINES.find((l) => l.id === activeDetail);

  return (
    <section id="lines" style={{ background: 'var(--white)' }}>
      <div className="lines-inner" style={{ maxWidth: 1100, margin: '0 auto', padding: '100px 40px' }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            marginBottom: 48,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          The 7 main lines
          <span style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }} />
        </div>

        <div
          className="two-col-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            alignItems: 'end',
            marginBottom: 0,
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(32px, 5vw, 56px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            Seven corridors.<br />One network.
          </h1>
          <p
            style={{ paddingBottom: 4, fontSize: 15, fontWeight: 300, lineHeight: 1.85, color: 'var(--ink2)' }}
          >
            Each BRT main line occupies one dedicated median lane — physically separated from
            mixed traffic, operating 24 hours. Click any line to see its rationale and connected routes.
          </p>
        </div>

        {/* Lines grid */}
        <div
          className="lines-grid-inner"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 2,
            marginTop: 48,
          }}
        >
          {LINES.map((line) => (
            <button
              key={line.id}
              id={`card-${line.id}`}
              onClick={() => toggleLine(line.id)}
              style={{
                position: 'relative',
                padding: '28px 18px 24px',
                cursor: 'pointer',
                background: line.bgCard,
                border: 'none',
                textAlign: 'left',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {/* Top color bar */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: activeDetail === line.id ? 8 : 5,
                  background: line.color,
                  transition: 'height 0.2s',
                }}
              />
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 32,
                  lineHeight: 1,
                  color: line.textColor,
                }}
              >
                L{line.id}
              </div>
              <div
                style={{
                  width: 28,
                  height: 4,
                  borderRadius: 2,
                  background: line.color,
                  margin: '10px 0',
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                {line.geo}
              </div>
              <div style={{ fontSize: 10, color: 'var(--ink)', marginTop: 2 }}>{line.name}</div>
              <div
                style={{
                  fontSize: 10,
                  color: 'var(--ink3)',
                  lineHeight: 1.5,
                  marginTop: 6,
                }}
              >
                {line.from} → {line.to}
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 10,
                  color: 'var(--ink3)',
                  letterSpacing: '0.06em',
                }}
              >
                {line.feederCount} feeders · {line.tertiaryCount} tertiary
              </div>
            </button>
          ))}
        </div>

        {/* Expandable detail */}
        {activeLine && (
          <div
            ref={detailRef}
            className="lines-detail-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 40,
              background: 'var(--ink-surface)',
              color: 'white',
              padding: 36,
              marginTop: 2,
              position: 'relative',
              animation: 'slideDown 0.25s ease',
            }}
          >
            <button
              onClick={() => setActiveDetail(null)}
              style={{
                position: 'absolute',
                top: 12,
                right: 16,
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.4)',
                cursor: 'pointer',
                fontSize: 18,
                lineHeight: 1,
              }}
            >
              ×
            </button>
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 22,
                  color: 'white',
                  marginBottom: 12,
                }}
              >
                L{activeLine.id} {activeLine.geo} — {activeLine.name}
              </h3>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.8,
                }}
              >
                {activeLine.description}
              </p>
              <div style={{ marginTop: 20 }}>
                <Link
                  href={`/routes/${activeLine.slug}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: activeLine.color,
                    textDecoration: 'none',
                    borderBottom: `1px solid ${activeLine.color}40`,
                    paddingBottom: 2,
                  }}
                >
                  View all stops & routes →
                </Link>
              </div>
            </div>
            <div>
              <h4
                style={{
                  fontSize: 10,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.3)',
                  marginBottom: 10,
                }}
              >
                Secondary &amp; tertiary lines
              </h4>
              <div
                className="route-scroll"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  maxHeight: 180,
                  overflowY: 'auto',
                }}
              >
                {activeLine.routes.map((route) => (
                  <div
                    key={route.c}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 11,
                      color: 'rgba(255,255,255,0.55)',
                      lineHeight: 1.5,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 12,
                        color: 'rgba(255,255,255,0.9)',
                        minWidth: 28,
                      }}
                    >
                      {route.c}
                    </span>
                    {route.n}
                    {route.tertiary && (
                      <span
                        style={{
                          fontSize: 9,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'rgba(255,255,255,0.3)',
                          border: '1px solid rgba(255,255,255,0.15)',
                          padding: '1px 5px',
                          borderRadius: 2,
                        }}
                      >
                        T
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Route code explanation */}
        <div
          style={{
            marginTop: 2,
            background: 'var(--bg2)',
            padding: '18px 24px',
            fontSize: 12,
            fontWeight: 300,
            color: 'var(--ink3)',
            lineHeight: 1.7,
          }}
        >
          Route codes are read digit by digit — 17 is &ldquo;one-seven&rdquo; (feeds L1), 100 is
          &ldquo;one-zero-zero&rdquo; (L1 tertiary). The code always tells you where the route belongs.
        </div>

        {/* Line rationale rows */}
        <div style={{ marginTop: 32 }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--ink3)',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            Why these corridors
            <span style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {LINES.map((line) => (
              <div
                key={line.id}
                className="rationale-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '4px 180px 1fr',
                  background: 'var(--white)',
                }}
              >
                <div className="rationale-bar" style={{ background: line.color }} />
                <div
                  className="rationale-label"
                  style={{
                    padding: '20px 18px',
                    borderRight: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 500,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: line.color,
                      marginBottom: 4,
                    }}
                  >
                    L{line.id} {line.geo}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>{line.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink3)', marginTop: 2 }}>
                    {line.from} → {line.to}
                  </div>
                </div>
                <div
                  className="rationale-body"
                  style={{ padding: '20px 24px' }}
                >
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', marginBottom: 5 }}>
                    {line.rationaleTitle}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 300,
                      color: 'var(--ink2)',
                      lineHeight: 1.75,
                    }}
                  >
                    {line.rationale}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 960px) {
          #lines .lines-grid-inner {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          /* Remove the inner div's 40px horizontal padding — the outer
             section[id] rule already gives 20px, so this was doubling up
             and leaving only ~270px content on a 390px phone. */
          #lines .lines-inner {
            padding-left: 0 !important;
            padding-right: 0 !important;
            padding-top: 60px !important;
            padding-bottom: 60px !important;
          }
          #lines .lines-grid-inner {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          #lines .lines-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
            padding: 24px !important;
          }
          /* Rationale rows: stack label above rationale text.
             Color bar becomes a left rail spanning both rows. */
          #lines .rationale-row {
            grid-template-columns: 4px 1fr !important;
            grid-template-rows: auto auto;
          }
          #lines .rationale-bar {
            grid-row: 1 / 3;
          }
          #lines .rationale-label {
            grid-column: 2;
            grid-row: 1;
            border-right: none !important;
            padding-bottom: 12px !important;
          }
          #lines .rationale-body {
            grid-column: 2;
            grid-row: 2;
            padding-top: 16px !important;
            padding-left: 18px !important;
            border-top: 1px solid var(--border);
          }
        }
      `}</style>
    </section>
  );
}
