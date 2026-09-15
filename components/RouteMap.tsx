import { LINES, toSvgX, toSvgY } from '@/data/lines';

const INTERCHANGE_NODES: [number, number][] = [
  [14.65122876168289, 120.94781866283915],
  [14.644397526815007, 121.03740089340707],
  [14.62126908176993, 121.04950208378365],
  [14.61380512623573, 121.03472332502203],
  [14.592677796636092, 121.05826141588206],
  [14.589123100653369, 121.0798853513428],
  [14.513168429199581, 121.03287848914802],
];

const TERMINAL_NODES: [number, number, string][] = [
  [14.65122876168289, 120.94781866283915, '#F6CF2B'],
  [14.5351391251443, 120.98344993482199, '#F6CF2B'],
  [14.731317830189338, 121.04744031476523, '#D92B2B'],
  [14.594428285384646, 120.98030381447833, '#D92B2B'],
  [14.616013233887331, 121.07432673925425, '#F07020'],
  [14.576943378981834, 120.9970938726442, '#7B4F2E'],
  [14.37780415225894, 121.04639748203935, '#7B4F2E'],
  [14.507776378831869, 120.99148984885977, '#2D9E5F'],
  [14.625264538814033, 121.12593952836187, '#1E5FA8'],
  [14.577620200270587, 121.14316923204228, '#7B3FA0'],
];

const MAP_LABELS: [number, number, string, string, number, number][] = [
  [14.65122876168289, 120.94781866283915, 'Navotas', 'start', 6, -2],
  [14.5351391251443, 120.98344993482199, 'MOA', 'start', 6, 3],
  [14.731317830189338, 121.04744031476523, 'Novaliches', 'start', 6, -2],
  [14.594428285384646, 120.98030381447833, 'Met. Theater', 'start', 6, 4],
  [14.616013233887331, 121.07432673925425, 'Libis', 'start', 6, -2],
  [14.507776378831869, 120.99148984885977, 'PITX', 'start', 6, 3],
  [14.625264538814033, 121.12593952836187, 'Sumulong', 'end', -6, -2],
  [14.577620200270587, 121.14316923204228, 'Taytay', 'end', -6, 4],
  [14.37780415225894, 121.04639748203935, 'Muntinlupa', 'start', 6, 3],
  [14.576943378981834, 120.9970938726442, 'Quirino', 'end', -6, -2],
  [14.62126908176993, 121.04950208378365, 'Cubao', 'start', 5, -5],
  [14.61380512623573, 121.03472332502203, 'Gilmore', 'end', -5, 3],
  [14.644397526815007, 121.03740089340707, 'EDSA–QA', 'end', -5, -4],
  [14.589123100653369, 121.0798853513428, 'Ortigas', 'end', -5, -4],
];

export const DRAW_ORDER: [number, string, number][] = [
  [5, '#2D9E5F', 2.5],
  [4, '#7B4F2E', 2.5],
  [1, '#F6CF2B', 3],
  [2, '#D92B2B', 2.5],
  [3, '#F07020', 2.5],
  [6, '#1E5FA8', 2.5],
  [7, '#7B3FA0', 2.5],
];

// Provincial bus gateway terminals — see /gateways. Several coincide with
// existing line termini (VGC, PITX, SM Muntinlupa, Taytay); the rest are
// unbuilt/proposed terminals placed approximately at the Metro Manila
// boundary (location "subject to planning" per the /gateways footnote).
const GATEWAY_NODES: [number, number, string][] = [
  [14.735, 120.936, 'NW'],
  [14.686, 120.983, 'N'],
  [14.73, 121.02, 'NNE'],
  [14.632, 121.145, 'NE'],
  [14.57762020027059, 121.14316923204228, 'SE'],
  [14.415, 121.043, 'SSE'],
  [14.37780415225894, 121.04639748203935, 'S'],
  [14.507776378831869, 120.99148984885977, 'SW'],
];

export default function RouteMap({
  activeId = 0,
  showGateways = false,
}: {
  activeId?: number;
  showGateways?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 270 415"
      width="270"
      height="415"
      style={{
        display: 'block',
        width: '100%',
        height: 'auto',
        background: 'var(--white)',
        border: '1px solid var(--border)',
      }}
    >
      {/* Polylines */}
      {DRAW_ORDER.map(([id, color, strokeWidth]) => {
        const line = LINES.find((l) => l.id === id);
        if (!line) return null;
        const dim = activeId !== 0 && id !== activeId;
        const points = line.gps
          .map(([lat, lon]) => `${toSvgX(lon).toFixed(1)},${toSvgY(lat).toFixed(1)}`)
          .join(' ');
        return (
          <polyline
            key={id}
            points={points}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity={dim ? 0.1 : 0.9}
            style={{ transition: 'stroke-opacity 0.2s' }}
          />
        );
      })}

      {/* Mid-stop dots */}
      {DRAW_ORDER.map(([id, color]) => {
        const line = LINES.find((l) => l.id === id);
        if (!line) return null;
        return line.gps.slice(1, -1).map(([lat, lon], i) => (
          <circle
            key={`${id}-${i}`}
            cx={toSvgX(lon).toFixed(1)}
            cy={toSvgY(lat).toFixed(1)}
            r={1.8}
            style={{ fill: 'var(--bg)' }}
            stroke={color}
            strokeWidth={1.2}
          />
        ));
      })}

      {/* Interchange squares */}
      {INTERCHANGE_NODES.map(([lat, lon], i) => {
        const x = toSvgX(lon), y = toSvgY(lat), s = 7;
        return (
          <rect
            key={i}
            x={(x - s / 2).toFixed(1)}
            y={(y - s / 2).toFixed(1)}
            width={s}
            height={s}
            style={{ fill: 'var(--bg)', stroke: 'var(--ink2)' }}
            strokeWidth={1.5}
            rx={1}
          />
        );
      })}

      {/* Terminal circles */}
      {TERMINAL_NODES.map(([lat, lon, color], i) => (
        <circle
          key={i}
          cx={toSvgX(lon as number).toFixed(1)}
          cy={toSvgY(lat as number).toFixed(1)}
          r={4.5}
          style={{ fill: 'var(--bg)' }}
          stroke={color as string}
          strokeWidth={2}
        />
      ))}

      {/* Labels */}
      {MAP_LABELS.map(([lat, lon, txt, anchor, dx, dy]) => (
        <text
          key={`${lat}-${lon}`}
          x={(toSvgX(lon as number) + (dx as number)).toFixed(1)}
          y={(toSvgY(lat as number) + (dy as number)).toFixed(1)}
          fontSize="7"
          fontFamily="DM Sans, sans-serif"
          style={{ fill: 'var(--ink3)' }}
          textAnchor={anchor as 'start' | 'end' | 'middle'}
        >
          {txt as string}
        </text>
      ))}

      {/* Gateway terminals */}
      {showGateways &&
        GATEWAY_NODES.map(([lat, lon, letter], i) => {
          const x = toSvgX(lon), y = toSvgY(lat), s = 5;
          return (
            <g key={`gw-${i}`}>
              <rect
                x={(x - s).toFixed(1)}
                y={(y - s).toFixed(1)}
                width={s * 2}
                height={s * 2}
                transform={`rotate(45 ${x.toFixed(1)} ${y.toFixed(1)})`}
                style={{ fill: 'var(--bg)' }}
                stroke="var(--ink)"
                strokeWidth={1.5}
              />
              <text
                x={x.toFixed(1)}
                y={(y - s - 3).toFixed(1)}
                fontSize="6"
                fontFamily="DM Sans, sans-serif"
                fontWeight={600}
                textAnchor="middle"
                style={{ fill: 'var(--ink2)' }}
              >
                {letter}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
