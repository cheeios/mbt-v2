import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMetadata, jsonLd, SITE_URL } from '@/lib/seo';
import Link from 'next/link';
import { LINES, getLineBySlug, feederTagColors, mbtTagColors, type Line } from '@/data/lines';
import { TbTrain } from 'react-icons/tb';
import RouteMap from '@/components/RouteMap';

type Props = {
  params: Promise<{ line: string }>;
};

export async function generateStaticParams() {
  return LINES.map((line) => ({ line: line.slug }));
}

// Search snippets cut off around 160 characters — lead with the route facts, then add
// as much of the line's own description as fits
function lineDescription(line: Line) {
  const facts = `L${line.id} ${line.name}: a proposed Metro Manila BRT line from ${line.from} to ${line.to} — ${line.stops} stops over ${line.km} km.`;
  const extra = line.description.split(/(?<=\.)\s/)[0];
  return facts.length + extra.length + 1 <= 160 ? `${facts} ${extra}` : facts;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { line: slug } = await params;
  const line = getLineBySlug(slug);
  if (!line) return { title: 'Line Not Found' };
  return pageMetadata({
    title: `L${line.id} ${line.name} — BRT Route`,
    description: lineDescription(line),
    path: `/routes/${line.slug}`,
    ogTitle: `MBT L${line.id} ${line.geo} — ${line.name}`,
    ogDescription: line.description,
  });
}

export default async function LineDetailPage({ params }: Props) {
  const { line: slug } = await params;
  const line = getLineBySlug(slug);
  if (!line) notFound();

  const feeders = line.routes.filter((r) => !r.tertiary);
  const tertiary = line.routes.filter((r) => r.tertiary);

  // Home › Routes › Line breadcrumb in search results
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'BRT Routes', item: `${SITE_URL}/routes` },
      { '@type': 'ListItem', position: 3, name: `L${line.id} ${line.name}`, item: `${SITE_URL}/routes/${line.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumb)} />
      {/* ── Line header ───────────────────────────────────────── */}
      <div style={{ paddingTop: 'var(--nav-h)', background: line.color }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }} className="line-hdr">
          <Link
            href="/routes"
            style={{
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'rgba(0,0,0,0.45)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              marginBottom: 12,
            }}
          >
            ← All Routes
          </Link>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, paddingBottom: 28 }}>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(48px, 8vw, 96px)',
                lineHeight: 1,
                color: 'rgba(0,0,0,0.12)',
                letterSpacing: '-0.02em',
                flexShrink: 0,
              }}
            >
              L{line.id}
            </div>
            <div>
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(22px, 4vw, 40px)',
                  fontWeight: 'inherit',
                  lineHeight: 1,
                  color: 'rgba(0,0,0,0.75)',
                  letterSpacing: '-0.02em',
                }}
              >
                {line.name}
              </h1>
              <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.45)', marginTop: 6, lineHeight: 1.4 }}>
                {line.from} → {line.to}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats bar ─────────────────────────────────────────── */}
      <div
        style={{
          background: 'var(--ink-surface)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto' }} className="stats-inner">
          <div style={{ display: 'flex', minWidth: 'max-content' }}>
            {[
              { num: `${line.km} km`, label: 'Total length' },
              { num: String(line.stops), label: 'Stations & stops' },
              { num: String(line.feederCount), label: 'Feeder routes' },
              { num: String(line.tertiaryCount), label: 'Tertiary routes' },
              { num: '24/7', label: 'Operations', accent: true },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  padding: '14px 18px',
                  borderRight: '1px solid rgba(255,255,255,0.06)',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 20,
                    lineHeight: 1,
                    color: s.accent ? line.color : 'white',
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{
                    fontSize: 9,
                    color: 'rgba(255,255,255,0.35)',
                    marginTop: 4,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ──────────────────────────────────────── */}
      {/*
        Mobile-first: single column, sidebar renders FIRST in DOM
        (map shows above station list on mobile).
        Desktop: two-column grid with sidebar on the right via grid-area.
      */}
      <div style={{ maxWidth: 1100, margin: '0 auto' }} className="line-detail-outer">

        {/* Sidebar: map + feeders + other lines — appears first on mobile */}
        <div className="line-detail-sidebar">
          <div className="line-detail-sidebar-inner">

            {/* Route schematic */}
            <div>
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                  color: 'var(--ink3)',
                  marginBottom: 8,
                }}
              >
                Route Schematic
              </div>
              <RouteMap activeId={line.id} />
              <p
                style={{
                  marginTop: 8,
                  fontSize: 10,
                  color: 'var(--ink3)',
                  lineHeight: 1.65,
                  fontStyle: 'italic',
                }}
              >
                Figure not to scale. All stations proposed — subject to revision.
              </p>
            </div>

            {/* Feeder routes */}
            <div>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: 'var(--ink3)',
                  marginBottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                Feeder routes
                <span
                  style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'var(--white)',
                  border: '1px solid var(--border)',
                }}
              >
                {feeders.map((route) => (
                  <div
                    key={route.c}
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'baseline',
                      fontSize: 12,
                      color: 'var(--ink2)',
                      padding: '10px 14px',
                      borderBottom: '1px solid var(--border)',
                      lineHeight: 1.4,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 13,
                        color: line.color,
                        minWidth: 24,
                        flexShrink: 0,
                      }}
                    >
                      {route.c}
                    </span>
                    {route.n}
                  </div>
                ))}
              </div>
            </div>

            {/* Tertiary routes */}
            {tertiary.length > 0 && (
              <div>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: 'var(--ink3)',
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  Tertiary routes
                  <span
                    style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }}
                  />
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'var(--white)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {tertiary.map((route) => (
                    <div
                      key={route.c}
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'baseline',
                        fontSize: 12,
                        color: 'var(--ink3)',
                        padding: '10px 14px',
                        borderBottom: '1px solid var(--border)',
                        lineHeight: 1.4,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 13,
                          color: 'var(--ink3)',
                          minWidth: 32,
                          flexShrink: 0,
                        }}
                      >
                        {route.c}
                      </span>
                      {route.n}
                    </div>
                  ))}
                </div>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 10,
                    color: 'var(--ink3)',
                    lineHeight: 1.5,
                  }}
                >
                  Codes 100+ are tertiary (T) lines — third-tier routes serving smaller
                  catchment areas.
                </p>
              </div>
            )}

            {/* Other lines */}
            <div>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: 'var(--ink3)',
                  marginBottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                Other lines
                <span
                  style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {LINES.filter((l) => l.id !== line.id).map((otherLine) => (
                  <Link
                    key={otherLine.id}
                    href={`/routes/${otherLine.slug}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      background: 'var(--white)',
                      border: '1px solid var(--border)',
                      textDecoration: 'none',
                      transition: 'background 0.12s',
                    }}
                    className="line-link-hover"
                  >
                    <div
                      style={{
                        width: 3,
                        height: 24,
                        background: otherLine.color,
                        borderRadius: 2,
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 500,
                          color: 'var(--ink)',
                          lineHeight: 1.3,
                        }}
                      >
                        L{otherLine.id} {otherLine.geo} — {otherLine.name}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--ink3)', marginTop: 1 }}>
                        {otherLine.from} → {otherLine.to}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Primary: rationale + station list — appears second on mobile */}
        <div className="line-detail-primary">

          {/* Rationale */}
          <div style={{ marginBottom: 36 }}>
            <div
              style={{
                fontSize: 10,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--ink3)',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              Why this corridor
              <span
                style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }}
              />
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(22px, 3vw, 32px)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: 16,
              }}
            >
              {line.rationaleTitle}
            </h2>
            <p
              style={{
                fontSize: 15,
                fontWeight: 300,
                lineHeight: 1.85,
                color: 'var(--ink2)',
              }}
            >
              {line.description}
            </p>
          </div>

          {/* Station list */}
          <div>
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
              Proposed stations &amp; stops
              <span
                style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }}
              />
            </div>

            <div
              style={{
                background: 'var(--white)',
                border: '1px solid var(--border)',
                padding: '20px 16px',
              }}
            >
              {/* Legend */}
              <div
                style={{
                  display: 'flex',
                  gap: 14,
                  marginBottom: 20,
                  flexWrap: 'wrap',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {[
                  { color: line.color, fill: line.color, label: 'Terminal', r: 7, shape: 'circle' },
                  { color: line.color, fill: 'white', label: 'Interchange', r: 6, shape: 'square' },
                  { color: line.color, fill: 'white', label: 'Stop', r: 5, shape: 'circle' },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 11,
                      color: 'var(--ink2)',
                    }}
                  >
                    <div
                      style={{
                        width: item.r * 2,
                        height: item.r * 2,
                        borderRadius: item.shape === 'circle' ? '50%' : 2,
                        border: `2px solid ${item.color}`,
                        background: item.fill,
                        flexShrink: 0,
                      }}
                    />
                    {item.label}
                  </div>
                ))}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 11,
                    color: 'var(--tag-rail-color)',
                  }}
                >
                  <span
                    style={{
                      background: 'var(--tag-rail-bg)',
                      color: 'var(--tag-rail-color)',
                      padding: '1px 5px',
                      borderRadius: 2,
                      fontSize: 9,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    LRT
                  </span>
                  Rail connection
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 11,
                    color: 'var(--tag-rail-color)',
                  }}
                >
                  <span
                    style={{
                      background: 'var(--tag-rail-bg)',
                      color: 'var(--tag-rail-color)',
                      padding: '1px 5px',
                      borderRadius: 2,
                      fontSize: 9,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <TbTrain size={12} />
                  </span>
                  Metro Manila Subway Project
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 11,
                    color: 'var(--ink3)',
                  }}
                >
                  <span
                    style={{
                      background: 'var(--tag-rail-bg)',
                      color: 'var(--tag-rail-color)',
                      padding: '1px 5px',
                      borderRadius: 2,
                      fontSize: 9,
                      letterSpacing: '0.06em',
                    }}
                  >
                    *
                  </span>
                  Proposed / Planned
                </div>
              </div>

              {/* Stops */}
              <div
                style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}
              >
                {line.stations.map((station, i) => {
                  const isTerminal = station.type === 't';
                  const isInterchange = station.type === 'ix';
                  const isLast = i === line.stations.length - 1;
                  return (
                    <div
                      key={i}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '32px 1fr auto',
                        gap: '0 12px',
                        alignItems: 'center',
                        position: 'relative',
                        minHeight: 36,
                      }}
                    >
                      {!isLast && (
                        <div
                          style={{
                            position: 'absolute',
                            left: 15,
                            top: 20,
                            bottom: -16,
                            width: 2,
                            background: line.color,
                            opacity: 0.3,
                            zIndex: 0,
                          }}
                        />
                      )}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                          zIndex: 1,
                          height: '100%',
                          padding: '7px 0',
                        }}
                      >
                        <div
                          style={{
                            width: isTerminal ? 16 : isInterchange ? 13 : 11,
                            height: isTerminal ? 16 : isInterchange ? 13 : 11,
                            borderRadius: isInterchange ? 3 : '50%',
                            border: `${isTerminal ? 3 : 2}px solid ${line.color}`,
                            background: isTerminal ? line.color : 'var(--white)',
                            flexShrink: 0,
                          }}
                        />
                      </div>
                      <div style={{ padding: '7px 0' }}>
                        <div
                          style={{
                            fontSize: isTerminal ? 13.5 : 13,
                            fontWeight: isTerminal || isInterchange ? 500 : 400,
                            color:
                              isTerminal || isInterchange ? 'var(--ink)' : 'var(--ink2)',
                            lineHeight: 1.3,
                          }}
                        >
                          {station.n}
                        </div>
                        {station.tags && station.tags.length > 0 && (
                          <div
                            style={{
                              display: 'flex',
                              gap: 4,
                              marginTop: 3,
                              flexWrap: 'wrap',
                            }}
                          >
                            {station.tags.map((tag) => (
                              <span
                                key={tag.l}
                                style={{
                                  fontSize: 9,
                                  letterSpacing: '0.06em',
                                  textTransform: 'uppercase',
                                  padding: '2px 6px',
                                  borderRadius: 2,
                                  whiteSpace: 'nowrap',
                                  ...(tag.cls === 'rail'
                                    ? { background: 'var(--tag-rail-bg)', color: 'var(--tag-rail-color)' }
                                    : tag.cls === 'feeder'
                                    ? (() => { const { bg, color } = feederTagColors(tag.l); return { background: bg, color }; })()
                                    : tag.cls === 'mbt'
                                    ? (() => { const { bg, color } = mbtTagColors(tag.l); return { background: bg, color }; })()
                                    : {
                                        background: 'var(--tag-misc-bg)',
                                        color: 'var(--tag-misc-color)',
                                      }),
                                }}
                              >
                                {tag.icon === 'subway' ? (
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                                    <TbTrain size={12} />*
                                  </span>
                                ) : tag.l}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      {station.d && (
                        <div
                          style={{
                            fontSize: 10,
                            color: 'var(--ink3)',
                            textAlign: 'right',
                            whiteSpace: 'nowrap',
                            padding: '7px 0',
                          }}
                        >
                          {station.d}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* ── Line header ── */
        .line-hdr {
          padding: 24px 20px 0;
        }

        /* ── Stats bar ── */
        .stats-inner {
          padding: 0 20px;
        }

        /* ── Main layout: mobile-first single column ── */
        .line-detail-outer {
          display: flex;
          flex-direction: column;
          gap: 32px;
          padding: 28px 20px 60px;
        }

        /* Sidebar sticky wrapper — only sticky on desktop */
        .line-detail-sidebar-inner {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* ── Desktop (≥ 768px) ── */
        @media (min-width: 768px) {
          .line-hdr {
            padding: 40px 40px 0;
          }
          .stats-inner {
            padding: 0 40px;
          }
          .line-detail-outer {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 280px;
            grid-template-areas: "primary sidebar";
            gap: 40px;
            padding: 48px 40px 80px;
          }
          .line-detail-sidebar {
            grid-area: sidebar;
          }
          .line-detail-primary {
            grid-area: primary;
          }
          .line-detail-sidebar-inner {
            position: sticky;
            top: calc(var(--nav-h) + 16px);
          }
        }
      `}</style>
    </>
  );
}
