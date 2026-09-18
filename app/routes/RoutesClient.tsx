'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LINES, feederTagColors, mbtTagColors, type Line, type Station } from '@/data/lines';
import { TbTrain } from 'react-icons/tb';
import RouteMap from '@/components/RouteMap';
import RouteIndexTable from '@/components/RouteIndexTable';

export default function RoutesClient() {
  const [openLineId, setOpenLineId] = useState<number | null>(null);
  const [activeMapLine, setActiveMapLine] = useState<number>(0);

  const toggleLine = (id: number) => {
    const newId = openLineId === id ? null : id;
    setOpenLineId(newId);
    if (newId !== null) setActiveMapLine(newId);
    else setActiveMapLine(0);
  };

  const selectMapLine = (id: number) => {
    setActiveMapLine(id);
    if (id !== 0) {
      setOpenLineId(id);
      setTimeout(() => {
        document.getElementById('line-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    } else {
      setOpenLineId(null);
    }
  };

  return (
    <>
      {/* Page header */}
      <div
        style={{
          padding: 'calc(var(--nav-h) + 52px) 40px 40px',
          maxWidth: 1100,
          margin: '0 auto',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
          The network
          <span style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }} />
        </div>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(36px, 5.5vw, 64px)',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            marginBottom: 14,
          }}
        >
          Seven corridors.<br />One system.
        </h1>
        <p style={{ fontSize: 14, fontWeight: 300, color: 'var(--ink2)', lineHeight: 1.75, maxWidth: 520, marginBottom: 24 }}>
          Proposed bus stops &amp; stations across all 7 BRT main lines, with feeder routes — 131.42 km of dedicated busway for Metro Manila.
        </p>
        <div style={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {[
            { num: '7', label: 'Main lines' },
            { num: '131.42', label: 'Main line km' },
            { num: '529.91', label: 'Total network km' },
            { num: '121', label: 'Total stops' },
            { num: '79', label: 'Feeder routes' },
          ].map((s) => (
            <div key={s.label} style={{ padding: '11px 18px', background: 'var(--white)', border: '1px solid var(--border)', fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase' as const, color: 'var(--ink3)' }}>
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 20, display: 'block', lineHeight: 1, marginBottom: 3, color: 'var(--ink)', letterSpacing: '-0.01em' }}>{s.num}</strong>
              {s.label}
            </div>
          ))}
          <div style={{ padding: '11px 18px', background: 'var(--ink-surface)', border: '1px solid var(--ink-surface)', fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase' as const, color: 'rgba(255,255,255,0.55)' }}>
            <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 20, display: 'block', lineHeight: 1, marginBottom: 3, color: 'var(--l1)', letterSpacing: '-0.01em' }}>24/7</strong>
            Operations
          </div>
        </div>
      </div>

      {/* Line pills – mobile */}
      <div
        style={{
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          padding: '16px 20px',
          gap: 6,
          borderBottom: '1px solid var(--border)',
          scrollbarWidth: 'none',
        }}
        className="flex md:hidden"
      >
        {LINES.map((line) => (
          <button
            key={line.id}
            onClick={() => toggleLine(line.id)}
            style={{
              flexShrink: 0,
              padding: '7px 14px',
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: '0.05em',
              border: `1.5px solid ${line.color}`,
              borderRadius: 2,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              background: openLineId === line.id ? line.color : 'var(--white)',
              color: openLineId === line.id ? '#fff' : line.textColor,
              fontFamily: 'var(--font-sans)',
            }}
          >
            L{line.id} {line.geo}
          </button>
        ))}
      </div>

      {/* Main layout */}
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '32px 40px 80px',
          display: 'grid',
          gridTemplateColumns: '300px minmax(0, 1fr)',
          gap: 32,
          alignItems: 'start',
        }}
        className="routes-layout"
      >
        {/* Map column */}
        <div style={{ position: 'sticky', top: 'calc(var(--nav-h) + 16px)' }} className="hidden md:block">
          <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--ink3)', marginBottom: 8 }}>Route Schematic</div>
          <RouteMap activeId={activeMapLine} />
          <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 6px' }}>
            {LINES.map((line) => (
              <button
                key={line.id}
                onClick={() => selectMapLine(activeMapLine === line.id ? 0 : line.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontSize: 11,
                  color: 'var(--ink2)',
                  padding: '5px 8px',
                  cursor: 'pointer',
                  border: `1px solid ${activeMapLine === line.id ? 'var(--border)' : 'transparent'}`,
                  borderRadius: 2,
                  background: activeMapLine === line.id ? 'var(--white)' : 'transparent',
                  fontWeight: activeMapLine === line.id ? 500 : 400,
                  fontFamily: 'var(--font-sans)',
                }}
              >
                <div style={{ width: 20, height: 4, borderRadius: 2, flexShrink: 0, background: line.color }} />
                L{line.id} · {line.name.replace(' Line', '')}
              </button>
            ))}
            <button
              onClick={() => selectMapLine(0)}
              style={{
                gridColumn: '1 / -1',
                marginTop: 2,
                padding: '6px 8px',
                fontSize: 10,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--ink3)',
                cursor: 'pointer',
                background: 'none',
                border: '1px solid var(--border)',
                borderRadius: 2,
                textAlign: 'left',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Show all lines
            </button>
          </div>
          <p style={{ marginTop: 10, fontSize: 10, color: 'var(--ink3)', lineHeight: 1.65, fontStyle: 'italic' }}>
            Figure not to scale. All stations proposed — subject to revision.
          </p>
        </div>

        {/* Directory column */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--ink3)', marginBottom: 8 }} className="hidden md:block">Route Directory</div>
          {LINES.map((line) => (
            <LineDirectoryCard
              key={line.id}
              line={line}
              isOpen={openLineId === line.id}
              onToggle={() => toggleLine(line.id)}
            />
          ))}
        </div>
      </div>

      {/* Full route index */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 40px 80px', borderTop: '1px solid var(--border)' }} className="routes-index">
        <div style={{ padding: '32px 0 20px' }}>
          <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--ink3)', marginBottom: 6 }}>
            Route Index
          </div>
          <p style={{ fontSize: 12, color: 'var(--ink3)', lineHeight: 1.6, maxWidth: 480 }}>
            Every main, feeder, and tertiary route in the network — 86 routes across 7 lines. Lengths shown are approximate, subject to revision as routes are finalized.
          </p>
        </div>
        <RouteIndexTable />
      </div>

      <style>{`
        @media (max-width: 640px) {
          .routes-index {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
        }
        @media (max-width: 960px) {
          .routes-layout {
            grid-template-columns: 1fr !important;
            padding: 24px 24px 60px !important;
            gap: 24px !important;
          }
        }
        @media (max-width: 640px) {
          .routes-layout {
            padding: 16px 16px 48px !important;
          }
        }
      `}</style>
    </>
  );
}

/* ── Station tag ── */
function StopTag({ cls, label, icon }: { cls: 'rail' | 'mbt' | 'feeder'; label: string; icon?: string }) {
  const { bg, color } =
    cls === 'rail'
      ? { bg: '#EBF2FB', color: '#1E5FA8' }
      : cls === 'feeder'
      ? feederTagColors(label)
      : cls === 'mbt'
      ? mbtTagColors(label)
      : { bg: 'rgba(26,25,23,0.06)', color: '#4A4845' };
  return (
    <span style={{ fontSize: 9, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '2px 6px', borderRadius: 2, whiteSpace: 'nowrap', background: bg, color }}>
      {icon === 'subway' ? (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
          <TbTrain size={12} />*
        </span>
      ) : label}
    </span>
  );
}

/* ── Station diagram stop ── */
function RouteStop({ station, isLast, lineColor }: { station: Station; isLast: boolean; lineColor: string }) {
  const isTerminal = station.type === 't';
  const isInterchange = station.type === 'ix';

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '28px 1fr auto',
        gap: '0 10px',
        alignItems: 'center',
        position: 'relative',
        minHeight: 32,
      }}
    >
      {/* Vertical connector */}
      {!isLast && (
        <div
          style={{
            position: 'absolute',
            left: 13,
            top: 18,
            bottom: -14,
            width: 2,
            background: lineColor,
            opacity: 0.35,
            zIndex: 0,
          }}
        />
      )}
      {/* Dot */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, height: '100%', padding: '6px 0' }}>
        <div
          style={{
            width: isTerminal ? 14 : isInterchange ? 12 : 10,
            height: isTerminal ? 14 : isInterchange ? 12 : 10,
            borderRadius: isInterchange ? 3 : '50%',
            border: `${isTerminal ? 3 : isInterchange ? 2.5 : 2}px solid ${lineColor}`,
            background: isTerminal ? lineColor : 'var(--white)',
            flexShrink: 0,
          }}
        />
      </div>
      {/* Info */}
      <div style={{ padding: '6px 0' }}>
        <div
          style={{
            fontSize: isTerminal ? 12.5 : 12,
            fontWeight: isTerminal || isInterchange ? 500 : 400,
            color: isTerminal || isInterchange ? 'var(--ink)' : 'var(--ink2)',
            lineHeight: 1.3,
          }}
        >
          {station.n}
        </div>
        {station.tags && station.tags.length > 0 && (
          <div style={{ display: 'flex', gap: 4, marginTop: 3, flexWrap: 'wrap' }}>
            {station.tags.map((tag) => (
              <StopTag key={tag.l} cls={tag.cls} label={tag.l} icon={tag.icon} />
            ))}
          </div>
        )}
      </div>
      {/* Distance */}
      {station.d && (
        <div style={{ fontSize: 10, color: 'var(--ink3)', textAlign: 'right', whiteSpace: 'nowrap', padding: '6px 0', alignSelf: 'center' }}>
          {station.d}
        </div>
      )}
    </div>
  );
}

/* ── Line directory card ── */
function LineDirectoryCard({ line, isOpen, onToggle }: { line: Line; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      id={`line-${line.id}`}
      style={{
        background: isOpen ? 'var(--bg)' : 'var(--white)',
        border: '1px solid var(--border)',
        marginBottom: -1,
        cursor: 'pointer',
        position: 'relative',
        zIndex: isOpen ? 1 : 0,
        '--line-color': line.color,
      } as React.CSSProperties}
    >
      {/* Header */}
      <div
        onClick={onToggle}
        style={{
          display: 'grid',
          gridTemplateColumns: '5px 58px 1fr 40px',
          alignItems: 'center',
          minHeight: 66,
        }}
      >
        <div style={{ height: '100%', minHeight: 66, background: line.color }} />
        <div style={{ padding: '0 12px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, lineHeight: 1, color: line.textColor }}>L{line.id}</div>
          <div style={{ width: 18, height: 3, borderRadius: 2, background: line.color }} />
        </div>
        <div style={{ padding: '14px 8px 14px 0' }}>
          <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.3 }}>
            {line.name} <span style={{ fontWeight: 300, color: 'var(--ink3)' }}>({line.geo})</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2, lineHeight: 1.4 }}>{line.from} → {line.to}</div>
          <div style={{ fontSize: 10, color: 'var(--ink3)', marginTop: 3, letterSpacing: '0.03em' }}>{line.stops} stops · {line.km} km</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: 22, color: 'var(--ink3)', transition: 'transform 0.2s, color 0.15s', transform: isOpen ? 'rotate(45deg)' : 'none' }}>
          +
        </div>
      </div>

      {/* Body */}
      {isOpen && (
        <div style={{ borderTop: '1px solid var(--border)' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1px 220px',
            }}
            className="line-body-inner"
          >
            {/* Stations */}
            <div style={{ padding: '20px 20px 20px 16px' }}>
              <span style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 14, display: 'block' }}>
                Proposed stations &amp; bus stops
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
                {line.stations.map((station, i) => (
                  <RouteStop
                    key={i}
                    station={station}
                    isLast={i === line.stations.length - 1}
                    lineColor={line.color}
                  />
                ))}
              </div>
            </div>
            {/* Divider */}
            <div style={{ background: 'var(--border)', height: '100%' }} className="line-divider" />
            {/* Feeders */}
            <div style={{ padding: '20px 20px' }} className="line-feeders">
              <span style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 14, display: 'block' }}>
                Feeder routes (BRT)
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {line.routes.map((route) => (
                  <div
                    key={route.c}
                    style={{
                      display: 'flex',
                      gap: 7,
                      alignItems: 'baseline',
                      fontSize: 11,
                      color: route.tertiary ? 'var(--ink3)' : 'var(--ink2)',
                      lineHeight: 1.55,
                      padding: '5px 0',
                      borderBottom: '1px solid rgba(26,25,23,0.05)',
                    }}
                  >
                    <span style={{ fontSize: 9.5, fontWeight: 600, color: 'var(--ink3)', minWidth: 22, flexShrink: 0 }}>{route.c}</span>
                    {route.n}
                    {route.tertiary && (
                      <span style={{ fontSize: 8, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink3)', border: '1px solid var(--border)', padding: '1px 4px', borderRadius: 1, marginLeft: 2, flexShrink: 0 }}>T</span>
                    )}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 20 }}>
                <Link
                  href={`/routes/${line.slug}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: line.color,
                    textDecoration: 'none',
                    borderBottom: `1px solid ${line.color}50`,
                    paddingBottom: 1,
                  }}
                >
                  Full line detail →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>{`
        @media (max-width: 960px) {
          .line-body-inner {
            grid-template-columns: 1fr !important;
          }
          .line-divider {
            display: none !important;
          }
          .line-feeders {
            border-top: 1px solid var(--border);
            padding: 16px 20px !important;
          }
        }
        @media (max-width: 640px) {
          .line-body-inner > div:first-child {
            padding: 16px 14px !important;
          }
          .line-feeders {
            padding: 14px 14px !important;
          }
        }
      `}</style>
    </div>
  );
}
