import { LINES, feederTagColors, type Route } from '@/data/lines';

/* ── Round route badge: colored circle, line-tinted, code in the center ── */
function RouteBadge({ code, color, main }: { code: string; color: string; main?: boolean }) {
  const { bg, color: fg } = feederTagColors(code);
  const size = main ? 34 : 26;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: main ? 13 : 10.5,
        letterSpacing: '-0.01em',
        background: main ? color : bg,
        color: main ? '#fff' : fg,
        border: main ? 'none' : `1px solid ${color}40`,
      }}
    >
      {code}
    </div>
  );
}

/* ── One row: badge + name (col 1), length (col 2) ── */
function IndexRow({
  code,
  color,
  name,
  km,
  main,
  tertiary,
}: {
  code: string;
  color: string;
  name: string;
  km: string;
  main?: boolean;
  tertiary?: boolean;
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        alignItems: 'center',
        gap: 12,
        padding: main ? '10px 4px' : '7px 4px',
        borderBottom: '1px solid rgba(26,25,23,0.06)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        <RouteBadge code={code} color={color} main={main} />
        <span
          style={{
            fontSize: main ? 13.5 : 12,
            fontWeight: main ? 600 : 400,
            color: tertiary ? 'var(--ink3)' : 'var(--ink)',
            lineHeight: 1.3,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {name}
        </span>
        {tertiary && (
          <span
            style={{
              fontSize: 8,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--ink3)',
              border: '1px solid var(--border)',
              padding: '1px 4px',
              borderRadius: 1,
              flexShrink: 0,
            }}
          >
            T
          </span>
        )}
      </div>
      <div
        style={{
          fontSize: main ? 12.5 : 11,
          fontWeight: main ? 600 : 400,
          color: main ? 'var(--ink)' : 'var(--ink3)',
          fontVariantNumeric: 'tabular-nums',
          whiteSpace: 'nowrap',
        }}
      >
        ~{km} km
      </div>
    </div>
  );
}

/** Full route index — every main, feeder, and tertiary route across all 7 lines,
 *  grouped by line, one row per route: badge + name, then approximate length. */
export default function RouteIndexTable() {
  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: 12,
          padding: '0 4px 6px',
          fontSize: 9,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: 'var(--ink3)',
        }}
      >
        <span>Route</span>
        <span>Approx. length</span>
      </div>
      {LINES.map((line) => {
        const feeders = line.routes.filter((r: Route) => !r.tertiary);
        const tertiaries = line.routes.filter((r: Route) => r.tertiary);
        return (
          <div key={line.id} style={{ marginBottom: 28 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 8,
                padding: '8px 10px',
                background: line.bgCard,
                borderLeft: `3px solid ${line.color}`,
                marginBottom: 2,
              }}
            >
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 15, color: line.textColor }}>
                L{line.id}
              </span>
              <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--ink)' }}>
                {line.name} <span style={{ fontWeight: 300, color: 'var(--ink3)' }}>({line.geo})</span>
              </span>
              <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink3)' }}>
                {1 + feeders.length + tertiaries.length} routes
              </span>
            </div>
            <IndexRow code={`L${line.id}`} color={line.color} name={line.name} km={line.km} main />
            {feeders.map((r) => (
              <IndexRow key={r.c} code={r.c} color={line.color} name={r.n} km={r.km ?? '—'} />
            ))}
            {tertiaries.map((r) => (
              <IndexRow key={r.c} code={r.c} color={line.color} name={r.n} km={r.km ?? '—'} tertiary />
            ))}
          </div>
        );
      })}
    </div>
  );
}
