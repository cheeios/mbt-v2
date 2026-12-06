// Metro Manila traffic simulation — MODELLED data, not measured.
//
// Speeds come from a simple demand-curve model (below), shaped to match the commonly
// reported patterns: inbound-heavy mornings, outbound-heavy evenings, a busy midday,
// near free flow before dawn, and slower traffic at known bottlenecks and toll plazas.
// Vehicle counts are then estimated from those speeds (see "Vehicles" below).
// It's an illustration for /simulation.
//
// Swap-in point for real data: replace SPEED_TABLE with measured values in the same
// shape — [corridorId][dayType][direction][segmentIndex][hour 0..23] in km/h — and the
// page, including the vehicle estimates, keeps working unchanged.

import { LINES } from '@/data/lines';
import { EXPRESSWAY_GEOMETRY, type RoadGeometry } from '@/data/expressways';
import line1Route from '@/data/routes/line1.json';
import line2Route from '@/data/routes/line2.json';
import line3Route from '@/data/routes/line3.json';
import line4Route from '@/data/routes/line4.json';
import line5Route from '@/data/routes/line5.json';
import line6Route from '@/data/routes/line6.json';
import line7Route from '@/data/routes/line7.json';
import { SUB_ROUTES } from '@/data/routes';

export type DayType = 'weekday' | 'weekend';
// 'fwd' runs in the order the corridor's stops are listed (first → last), 'rev' back.
export type Direction = 'fwd' | 'rev';
export type MainCorridorId =
  | 'edsa'
  | 'quezon'
  | 'c5'
  | 'osmena'
  | 'roxas'
  | 'aurora'
  | 'ortigas'
  | 'nlex'
  | 'harbor'
  | 'connector'
  | 'mindanao'
  | 'skyway'
  | 'slex';
// Secondary (feeder / tertiary) routes: `feeder-<line>-<route code>`.
export type CorridorId = MainCorridorId | `feeder-${number}-${string}`;
export type CorridorGroup = 'mbt' | 'expressway' | 'feeder';

export const DIRECTION_IDS: Direction[] = ['fwd', 'rev'];

export interface Segment {
  index: number;
  from: string; // start, in 'fwd' order
  to: string; // end, in 'fwd' order
  coords: [number, number][]; // [lon, lat], 'fwd' order
  lengthKm: number;
}

export interface Corridor {
  id: CorridorId;
  name: string;
  group: CorridorGroup;
  mbtLine?: number;
  parentLine?: number; // secondary routes: the MBT line they feed
  fullName?: string; // secondary routes: e.g. "A. Mabini – Moriones Street Line"
  tertiary?: boolean;
  color?: string; // MBT line colour, for the road tag
  freeFlowKmh: number;
  lanes: number; // general traffic lanes per direction (approximate)
  // Measured vehicles per weekday (both directions) to calibrate this road's vehicle
  // estimates against. Without one, the road uses EDSA's calibration per lane.
  dailyVehiclesCount?: number; // reported vehicles using the road per day
  inbound: Direction; // the direction that carries the morning commute into the core
  dirs: Record<Direction, { label: string; short: string }>;
  nodes: { name: string; coord: [number, number] }[];
  segments: Segment[];
  lengthKm: number;
}

// ── Geometry helpers ─────────────────────────────────────────────────────────

type LonLat = [number, number];

function haversineKm([lon1, lat1]: LonLat, [lon2, lat2]: LonLat) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function pathKm(coords: LonLat[]) {
  let km = 0;
  for (let i = 1; i < coords.length; i++) km += haversineKm(coords[i - 1], coords[i]);
  return km;
}

// Douglas–Peucker, in degrees (≈ metres / 111,000 at Manila's latitude).
function simplify(pts: LonLat[], tol = 0.00008): LonLat[] {
  if (pts.length < 3) return pts;
  const k = Math.cos((14.6 * Math.PI) / 180);
  const [ax, ay] = [pts[0][0] * k, pts[0][1]];
  const [bx, by] = [pts[pts.length - 1][0] * k, pts[pts.length - 1][1]];
  const len2 = (bx - ax) ** 2 + (by - ay) ** 2;
  let maxD = -1;
  let idx = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const px = pts[i][0] * k;
    const py = pts[i][1];
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / len2));
    const d = Math.hypot(px - (ax + t * (bx - ax)), py - (ay + t * (by - ay)));
    if (d > maxD) {
      maxD = d;
      idx = i;
    }
  }
  if (maxD <= tol) return [pts[0], pts[pts.length - 1]];
  return [...simplify(pts.slice(0, idx + 1), tol).slice(0, -1), ...simplify(pts.slice(idx), tol)];
}

// Split a street-following path at the points nearest each named node. Falls back to
// straight node-to-node segments if the nodes don't land in order along the path.
function splitPath(path: LonLat[], nodes: { name: string; coord: LonLat }[]): RoadGeometry {
  const nearest = (c: LonLat, from: number) => {
    let best = from;
    let bestD = Infinity;
    for (let i = from; i < path.length; i++) {
      const d = (path[i][0] - c[0]) ** 2 + (path[i][1] - c[1]) ** 2;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  };
  const idx: number[] = [];
  for (const n of nodes) idx.push(nearest(n.coord, idx.length ? idx[idx.length - 1] : 0));
  const ok = idx.every((v, i) => i === 0 || v > idx[i - 1]);
  if (!ok) {
    return { nodes, segments: nodes.slice(0, -1).map((n, i) => [n.coord, nodes[i + 1].coord]) };
  }
  return {
    nodes: nodes.map((n, i) => ({ name: n.name, coord: path[idx[i]] })),
    segments: idx.slice(0, -1).map((start, i) => simplify(path.slice(start, idx[i + 1] + 1))),
  };
}

function buildCorridor(
  base: Omit<Corridor, 'nodes' | 'segments' | 'lengthKm'>,
  geo: RoadGeometry,
): Corridor {
  const segments = geo.segments.map((coords, i) => ({
    index: i,
    from: geo.nodes[i].name,
    to: geo.nodes[i + 1].name,
    coords,
    lengthKm: pathKm(coords),
  }));
  return { ...base, nodes: geo.nodes, segments, lengthKm: segments.reduce((s, seg) => s + seg.lengthKm, 0) };
}

// ── MBT main-line corridors ──────────────────────────────────────────────────
// Each follows the line's street-level route (data/routes/lineN.json), split at its
// stations (data/lines.ts). This is TODAY's mixed traffic on those streets.

const ROUTE_PATHS: Record<number, [number, number][]> = {
  1: line1Route.gps as [number, number][],
  2: line2Route.gps as [number, number][],
  3: line3Route.gps as [number, number][],
  4: line4Route.gps as [number, number][],
  5: line5Route.gps as [number, number][],
  6: line6Route.gps as [number, number][],
  7: line7Route.gps as [number, number][],
};

function cleanStationName(n: string) {
  return n.replace(/\s+(Stop|Station|Terminal|Interchange)$/, '').replace(/\*$/, '');
}

// Station positions: the line's own coordinates when there's one per station; otherwise
// placed along the route by the cumulative station-to-station distances.
function mbtGeometry(lineId: number): RoadGeometry {
  const line = LINES.find((l) => l.id === lineId)!;
  let path: LonLat[] = ROUTE_PATHS[lineId].map(([lat, lon]) => [lon, lat]);
  const first: LonLat = [line.gps[0][1], line.gps[0][0]];
  if (haversineKm(path[0], first) > haversineKm(path[path.length - 1], first)) path = [...path].reverse();

  if (line.gps.length === line.stations.length) {
    const nodes = line.stations.map((s, i) => ({
      name: cleanStationName(s.n),
      coord: [line.gps[i][1], line.gps[i][0]] as LonLat,
    }));
    return splitPath(path, nodes);
  }
  {
    const parseKm = (d?: string) => {
      if (!d) return 0;
      const v = parseFloat(d);
      return d.trim().endsWith('km') ? v : v / 1000;
    };
    const cum: number[] = [];
    line.stations.forEach((s, i) => cum.push(i === 0 ? 0 : cum[i - 1] + parseKm(s.d)));
    const total = pathKm(path);
    const along: number[] = [0];
    for (let i = 1; i < path.length; i++) along.push(along[i - 1] + haversineKm(path[i - 1], path[i]));
    // Path index of each station, kept strictly increasing so no stretch is empty.
    const idx: number[] = [];
    line.stations.forEach((_, i) => {
      const target = (cum[i] / cum[cum.length - 1]) * total;
      let j = along.findIndex((a) => a >= target);
      if (j === -1) j = path.length - 1;
      if (i > 0 && j <= idx[i - 1]) j = Math.min(path.length - 1, idx[i - 1] + 1);
      idx.push(j);
    });
    return {
      nodes: line.stations.map((s, i) => ({ name: cleanStationName(s.n), coord: path[idx[i]] })),
      segments: idx.slice(0, -1).map((start, i) => simplify(path.slice(start, idx[i + 1] + 1))),
    };
  }
}

// The EDSA corridor follows MBT L1 (EDSA Line) from its Navotas Terminal, joining EDSA
// at Monumento and running to Roxas Boulevard. Named at the landmarks below, split
// along L1's street-level route.
const L1 = LINES.find((l) => l.id === 1)!;
const EDSA_NODE_NAMES = [
  'Navotas', 'Dagat-Dagatan', 'A. Mabini', 'Monumento', 'Bagong Barrio', 'Balintawak', 'Kaingin', 'Muñoz', 'SM North EDSA', 'North Avenue',
  'Quezon Avenue', 'Kamuning', 'Cubao', 'Main Avenue', 'White Plains', 'Ortigas', 'Shaw', 'Boni',
  'Guadalupe', 'Kalayaan', 'Buendia', 'Ayala', 'Magallanes', 'Taft', 'Roxas Blvd',
];
function edsaGeometry(): RoadGeometry {
  const nodes = L1.gps.slice(0, 25).map(([lat, lon], i) => ({ name: EDSA_NODE_NAMES[i], coord: [lon, lat] as LonLat }));
  let path: LonLat[] = ROUTE_PATHS[1].map(([lat, lon]) => [lon, lat]);
  if (haversineKm(path[0], nodes[0].coord) > haversineKm(path[path.length - 1], nodes[0].coord)) {
    path = [...path].reverse();
  }
  return splitPath(path, nodes);
}

// MMDA has reported EDSA traffic at roughly 400,000 vehicles a day (both directions).
// Vehicle-estimate calibration target — replace with the latest MMDA count when
// available. It counts vehicles that use EDSA in a day, most for only part of its length,
// so it is compared with the model's vehicle-km (implied average trip on EDSA) rather
// than forced onto the flow past one point.
export const EDSA_DAILY_VEHICLES = 400_000;

const NS = { fwd: { label: 'Southbound', short: 'SB' }, rev: { label: 'Northbound', short: 'NB' } };
const EW = { fwd: { label: 'Eastbound', short: 'EB' }, rev: { label: 'Westbound', short: 'WB' } };
const lineColor = (id: number) => LINES.find((l) => l.id === id)!.color;

// Speed limits and lane counts are approximate; lanes exclude dedicated bus lanes.
const MAIN_CORRIDORS: Corridor[] = [
  buildCorridor(
    { id: 'edsa', name: 'EDSA', group: 'mbt', mbtLine: 1, color: lineColor(1), freeFlowKmh: 60, lanes: 5, inbound: 'fwd', dirs: NS, dailyVehiclesCount: EDSA_DAILY_VEHICLES },
    edsaGeometry(),
  ),
  buildCorridor(
    { id: 'quezon', name: 'Quezon Ave.', group: 'mbt', mbtLine: 2, color: lineColor(2), freeFlowKmh: 60, lanes: 4, inbound: 'fwd', dirs: NS },
    mbtGeometry(2),
  ),
  buildCorridor(
    { id: 'c5', name: 'C5', group: 'mbt', mbtLine: 3, color: lineColor(3), freeFlowKmh: 60, lanes: 4, inbound: 'fwd', dirs: NS },
    mbtGeometry(3),
  ),
  buildCorridor(
    { id: 'osmena', name: 'Osmeña Hwy.', group: 'mbt', mbtLine: 4, color: lineColor(4), freeFlowKmh: 60, lanes: 3, inbound: 'rev', dirs: NS },
    mbtGeometry(4),
  ),
  buildCorridor(
    { id: 'roxas', name: 'Roxas Blvd.', group: 'mbt', mbtLine: 5, color: lineColor(5), freeFlowKmh: 60, lanes: 4, inbound: 'rev', dirs: NS },
    mbtGeometry(5),
  ),
  buildCorridor(
    { id: 'aurora', name: 'Aurora Blvd.', group: 'mbt', mbtLine: 6, color: lineColor(6), freeFlowKmh: 50, lanes: 2, inbound: 'rev', dirs: EW },
    mbtGeometry(6),
  ),
  buildCorridor(
    { id: 'ortigas', name: 'Ortigas Ave.', group: 'mbt', mbtLine: 7, color: lineColor(7), freeFlowKmh: 60, lanes: 3, inbound: 'rev', dirs: EW },
    mbtGeometry(7),
  ),
  buildCorridor(
    { id: 'nlex', name: 'NLEX', group: 'expressway', freeFlowKmh: 100, lanes: 4, inbound: 'fwd', dirs: NS },
    EXPRESSWAY_GEOMETRY.nlex,
  ),
  // NLEX's Metro Manila extensions. Inbound (towards Manila) is 'fwd' for the Harbor
  // Link and Connector; the Mindanao Ave. Link runs westbound onto NLEX.
  buildCorridor(
    { id: 'harbor', name: 'NLEX Harbor Link', group: 'expressway', freeFlowKmh: 80, lanes: 3, inbound: 'fwd', dirs: NS },
    EXPRESSWAY_GEOMETRY.harbor,
  ),
  buildCorridor(
    { id: 'connector', name: 'NLEX Connector', group: 'expressway', freeFlowKmh: 80, lanes: 2, inbound: 'fwd', dirs: NS },
    EXPRESSWAY_GEOMETRY.connector,
  ),
  buildCorridor(
    {
      id: 'mindanao',
      name: 'Mindanao Ave. Link',
      group: 'expressway',
      freeFlowKmh: 80,
      lanes: 3,
      inbound: 'rev',
      dirs: { fwd: EW.rev, rev: EW.fwd },
    },
    EXPRESSWAY_GEOMETRY.mindanao,
  ),
  buildCorridor(
    { id: 'skyway', name: 'Skyway', group: 'expressway', freeFlowKmh: 80, lanes: 3, inbound: 'rev', dirs: NS },
    EXPRESSWAY_GEOMETRY.skyway,
  ),
  buildCorridor(
    { id: 'slex', name: 'SLEX', group: 'expressway', freeFlowKmh: 95, lanes: 4, inbound: 'rev', dirs: NS },
    EXPRESSWAY_GEOMETRY.slex,
  ),
];

// ── Secondary routes (feeders and tertiary) ──────────────────────────────────
// The 79 plotted MBT feeder/tertiary routes (data/routes/lineN-XX.json). They have no
// named stops, so each is cut into ~1 km stretches named by distance. Direction labels
// come from the route's overall bearing; the morning commute runs towards whichever
// end meets the parent MBT line.

const FEEDER_STRETCH_KM = 1;

function feederGeometry(path: LonLat[]): RoadGeometry {
  const along: number[] = [0];
  for (let i = 1; i < path.length; i++) along.push(along[i - 1] + haversineKm(path[i - 1], path[i]));
  const total = along[along.length - 1];
  const n = Math.max(1, Math.round(total / FEEDER_STRETCH_KM));
  const idx: number[] = [0];
  for (let k = 1; k < n; k++) {
    let j = along.findIndex((a) => a >= (k * total) / n);
    if (j <= idx[k - 1]) j = idx[k - 1] + 1;
    if (j >= path.length - 1) break;
    idx.push(j);
  }
  idx.push(path.length - 1);
  return {
    nodes: idx.map((i) => ({ name: `km ${along[i].toFixed(1)}`, coord: path[i] })),
    segments: idx.slice(0, -1).map((start, k) => simplify(path.slice(start, idx[k + 1] + 1))),
  };
}

function nearestKm(p: LonLat, path: LonLat[]) {
  let best = Infinity;
  for (let i = 0; i < path.length; i += 3) best = Math.min(best, haversineKm(p, path[i]));
  return best;
}

function bearingDirs(a: LonLat, b: LonLat): Corridor['dirs'] {
  const dLat = b[1] - a[1];
  const dLon = (b[0] - a[0]) * Math.cos((14.6 * Math.PI) / 180);
  if (Math.abs(dLat) >= Math.abs(dLon)) return dLat < 0 ? NS : { fwd: NS.rev, rev: NS.fwd };
  return dLon > 0 ? EW : { fwd: EW.rev, rev: EW.fwd };
}

const FEEDER_CORRIDORS: Corridor[] = SUB_ROUTES.filter((r) => r.gps.length > 1 && r.lineId && r.routeCode)
  .sort((a, b) => a.lineId! - b.lineId! || parseInt(a.routeCode!, 10) - parseInt(b.routeCode!, 10))
  .map((r) => {
    const path: LonLat[] = r.gps.map(([lat, lon]) => [lon, lat]);
    const parent: LonLat[] = ROUTE_PATHS[r.lineId!].map(([lat, lon]) => [lon, lat]);
    const endNearer = nearestKm(path[path.length - 1], parent) < nearestKm(path[0], parent);
    return buildCorridor(
      {
        id: `feeder-${r.lineId!}-${r.routeCode!}`,
        name: `Route ${r.routeCode}`,
        fullName: r.routeName ?? undefined,
        group: 'feeder',
        parentLine: r.lineId,
        tertiary: !!r.tertiary,
        color: lineColor(r.lineId!),
        freeFlowKmh: r.tertiary ? 30 : 40,
        lanes: r.tertiary ? 1 : 2,
        inbound: endNearer ? 'fwd' : 'rev',
        dirs: bearingDirs(path[0], path[path.length - 1]),
      },
      feederGeometry(path),
    );
  });

export const CORRIDORS: Corridor[] = [...MAIN_CORRIDORS, ...FEEDER_CORRIDORS];

export const CORRIDOR_BY_ID = Object.fromEntries(CORRIDORS.map((c) => [c.id, c])) as Record<
  CorridorId,
  Corridor
>;

// ── The speed model ──────────────────────────────────────────────────────────

// How much worse than the corridor average each segment gets, 0 = typical. Keyed by
// the segment's start node ('fwd' order). `mall` is extra weekend load. Segments not
// listed get a small generic value (more at MBT interchanges — see bottleneckOf).
const SEGMENT_TRAITS: Partial<Record<MainCorridorId, Record<string, { bottleneck: number; mall?: number }>>> = {
  edsa: {
    Navotas: { bottleneck: 0.08 },
    'Dagat-Dagatan': { bottleneck: 0.1 },
    'A. Mabini': { bottleneck: 0.12 },
    Monumento: { bottleneck: 0.12 },
    'Bagong Barrio': { bottleneck: 0.08 },
    Balintawak: { bottleneck: 0.2 },
    Kaingin: { bottleneck: 0.05 },
    Muñoz: { bottleneck: 0.08 },
    'SM North EDSA': { bottleneck: 0.14, mall: 0.25 },
    'North Avenue': { bottleneck: 0.1, mall: 0.15 },
    'Quezon Avenue': { bottleneck: 0.1 },
    Kamuning: { bottleneck: 0.15 },
    Cubao: { bottleneck: 0.24, mall: 0.25 },
    'Main Avenue': { bottleneck: 0.1 },
    'White Plains': { bottleneck: 0.04 },
    Ortigas: { bottleneck: 0.22, mall: 0.15 },
    Shaw: { bottleneck: 0.24, mall: 0.25 },
    Boni: { bottleneck: 0.14 },
    Guadalupe: { bottleneck: 0.24 },
    Kalayaan: { bottleneck: 0.12 },
    Buendia: { bottleneck: 0.16 },
    Ayala: { bottleneck: 0.22, mall: 0.2 },
    Magallanes: { bottleneck: 0.2 },
    Taft: { bottleneck: 0.2, mall: 0.15 },
  },
  nlex: {
    Balagtas: { bottleneck: 0.02 },
    Bocaue: { bottleneck: 0.14 }, // Bocaue toll plaza
    Marilao: { bottleneck: 0.06 },
    Meycauayan: { bottleneck: 0.1 },
    'Paso de Blas': { bottleneck: 0.12 },
    'Harbor Link': { bottleneck: 0.25 }, // merge into Balintawak
  },
  harbor: {
    NLEX: { bottleneck: 0.1 },
    Karuhatan: { bottleneck: 0.08 },
    'C-3': { bottleneck: 0.16 }, // port trucks merging towards C-3 / R-10
  },
  connector: {
    'C-3': { bottleneck: 0.08 },
    España: { bottleneck: 0.16 }, // exit queues onto España
  },
  mindanao: {
    'Mindanao Ave.': { bottleneck: 0.18 }, // merge from Mindanao Avenue
  },
  skyway: {
    Balintawak: { bottleneck: 0.12 },
    'Quezon Avenue': { bottleneck: 0.06 },
    'G. Araneta': { bottleneck: 0.04 },
    Nagtahan: { bottleneck: 0.06 },
    Quirino: { bottleneck: 0.12 },
    Buendia: { bottleneck: 0.18 },
    Magallanes: { bottleneck: 0.12 },
    NAIA: { bottleneck: 0.08 },
    'C-5': { bottleneck: 0.06 },
    Bicutan: { bottleneck: 0.06 },
    Sucat: { bottleneck: 0.08 },
    Alabang: { bottleneck: 0.16 },
  },
  slex: {
    Magallanes: { bottleneck: 0.3 },
    Nichols: { bottleneck: 0.18 },
    'C-5': { bottleneck: 0.22 },
    Bicutan: { bottleneck: 0.2 },
    Sucat: { bottleneck: 0.18 },
    Alabang: { bottleneck: 0.26 },
    'Susana Heights': { bottleneck: 0.1 },
    'San Pedro': { bottleneck: 0.06 },
    Carmona: { bottleneck: 0.08 },
    'Santa Rosa': { bottleneck: 0.12 },
    Cabuyao: { bottleneck: 0.1 },
  },
};

// Stable 0..1 pseudo-random number from a few integers.
function hash01(a: number, b: number, c = 0) {
  const x = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return x - Math.floor(x);
}

function bottleneckOf(c: Corridor, ci: number, seg: Segment) {
  const known = SEGMENT_TRAITS[c.id as MainCorridorId]?.[seg.from];
  if (known) return known;
  // Generic arterial: some variation, plus extra where MBT lines cross (interchanges).
  const line = c.mbtLine ? LINES.find((l) => l.id === c.mbtLine) : undefined;
  const ix = line?.stations.some((s) => s.type === 'ix' && cleanStationName(s.n) === seg.from);
  return { bottleneck: 0.04 + 0.12 * hash01(ci, seg.index, 7) + (ix ? 0.1 : 0) };
}

const MIN_KMH = 6;
const LOAD_CURVE = 0.9; // speed = freeFlow × (1 − LOAD_CURVE × load^1.5)

// Bell curve on a 24-hour clock (wraps around midnight).
function bell(h: number, mu: number, sigma: number) {
  let d = Math.abs(h - mu);
  d = Math.min(d, 24 - d);
  return Math.exp(-(d * d) / (2 * sigma * sigma));
}

// Corridor-wide demand, 0 (empty) to ~1 (saturated). `inbound` = this direction
// carries the morning commute into the core.
type DemandFn = (day: DayType, inbound: boolean, h: number) => number;

const COUNTER_SHARE = 0.4;
const PEAK_BOOST = 1.12; // keeps peak-direction trip times where they were before the counter-peak cut

// City arterials (EDSA's own values are the reference: 0.27 / 0.42 / 0.25 / 0.45).
function arterialDemand(base: number, peak: number, counter: number, midday: number): DemandFn {
  return (day, inbound, h) => {
    if (day === 'weekday') {
      return (
        base +
        // The counter-peak direction is much lighter than the peak (camera check:
        // EDSA–Orense at 17:30, one side jammed and the other nearly empty).
        (inbound ? peak * PEAK_BOOST : counter * COUNTER_SHARE) * bell(h, 7.75, 1.6) +
        (inbound ? counter * COUNTER_SHARE : peak * PEAK_BOOST) * bell(h, 18.75, 2) +
        midday * bell(h, 13.5, 3.2)
      );
    }
    return base * 0.93 + 0.1 * bell(h, 10, 2) + midday * 0.9 * bell(h, 15, 4) + 0.12 * bell(h, 19.5, 1.6);
  };
}

// Expressways: lighter base (tolls), sharper commute peaks, and a weekend pattern of
// leaving the city in the morning and coming back in the late afternoon.
function expresswayDemand(base: number, peak: number, counter: number, midday: number): DemandFn {
  return (day, inbound, h) => {
    if (day === 'weekday') {
      return (
        base +
        (inbound ? peak : counter) * bell(h, 7.5, 1.5) +
        (inbound ? counter : peak) * bell(h, 18, 1.8) +
        midday * bell(h, 13, 3.5)
      );
    }
    return (
      base * 0.9 +
      (inbound ? 0.1 : 0.32) * bell(h, 8.5, 2) +
      (inbound ? 0.38 : 0.12) * bell(h, 17.5, 2.5) +
      midday * 0.8 * bell(h, 13, 4)
    );
  };
}

const DEMAND: Record<MainCorridorId, DemandFn> = {
  edsa: arterialDemand(0.27, 0.42, 0.25, 0.45),
  quezon: arterialDemand(0.25, 0.4, 0.25, 0.42),
  c5: arterialDemand(0.27, 0.42, 0.28, 0.42),
  osmena: arterialDemand(0.25, 0.38, 0.25, 0.42),
  roxas: arterialDemand(0.22, 0.36, 0.24, 0.38),
  aurora: arterialDemand(0.25, 0.38, 0.25, 0.45),
  ortigas: arterialDemand(0.27, 0.45, 0.28, 0.42),
  nlex: expresswayDemand(0.12, 0.5, 0.28, 0.25),
  harbor: expresswayDemand(0.16, 0.42, 0.3, 0.34), // steady truck traffic through midday
  connector: expresswayDemand(0.1, 0.4, 0.22, 0.2),
  mindanao: expresswayDemand(0.12, 0.45, 0.25, 0.25),
  skyway: expresswayDemand(0.1, 0.42, 0.22, 0.2),
  slex: expresswayDemand(0.15, 0.62, 0.35, 0.3),
};
const FEEDER_DEMAND = arterialDemand(0.2, 0.34, 0.22, 0.38);
const TERTIARY_DEMAND = arterialDemand(0.18, 0.3, 0.2, 0.36);

function demandOf(c: Corridor): DemandFn {
  if (c.group === 'feeder') return c.tertiary ? TERTIARY_DEMAND : FEEDER_DEMAND;
  return DEMAND[c.id as MainCorridorId];
}

function modelSpeed(c: Corridor, ci: number, day: DayType, dir: Direction, seg: Segment, h: number) {
  const traits = bottleneckOf(c, ci, seg);
  const extra = traits.bottleneck + (day === 'weekend' ? traits.mall ?? 0 : 0);
  const d = demandOf(c)(day, dir === c.inbound, h);
  const jitter = (hash01(seg.index + ci * 4.1414, h, dir === 'fwd' ? 0 : 1) - 0.5) * 0.08;
  const load = Math.max(0, Math.min(1, d * (0.85 + extra) + jitter));
  return Math.max(MIN_KMH, c.freeFlowKmh * (1 - LOAD_CURVE * load ** 1.5));
}

type SpeedTable = Record<CorridorId, Record<DayType, Record<Direction, number[][]>>>;

function buildTable(): SpeedTable {
  const table = {} as SpeedTable;
  CORRIDORS.forEach((c, ci) => {
    table[c.id] = {} as Record<DayType, Record<Direction, number[][]>>;
    for (const day of ['weekday', 'weekend'] as DayType[]) {
      table[c.id][day] = {} as Record<Direction, number[][]>;
      for (const dir of DIRECTION_IDS) {
        table[c.id][day][dir] = c.segments.map((seg) =>
          Array.from({ length: 24 }, (_, h) => Math.round(modelSpeed(c, ci, day, dir, seg, h) * 10) / 10),
        );
      }
    }
  });
  return table;
}

export const SPEED_TABLE: SpeedTable = buildTable();

// ── Speed queries ────────────────────────────────────────────────────────────

// t is clock time in hours, 0–24 (24 = midnight). Linear blend between hourly values.
export function speedAt(id: CorridorId, day: DayType, dir: Direction, segIndex: number, t: number) {
  const row = SPEED_TABLE[id][day][dir][segIndex];
  const h0 = Math.floor(t) % 24;
  const h1 = (h0 + 1) % 24;
  const f = t - Math.floor(t);
  return row[h0] * (1 - f) + row[h1] * f;
}

// End-to-end trip time in minutes for one direction at clock time t.
export function travelMinutes(id: CorridorId, day: DayType, dir: Direction, t: number) {
  return CORRIDOR_BY_ID[id].segments.reduce(
    (m, seg) => m + (seg.lengthKm / speedAt(id, day, dir, seg.index, t)) * 60,
    0,
  );
}

// Corridor average speed (total distance ÷ total time) at clock time t.
export function corridorSpeed(id: CorridorId, day: DayType, dir: Direction, t: number) {
  return CORRIDOR_BY_ID[id].lengthKm / (travelMinutes(id, day, dir, t) / 60);
}

// ── Vehicles (estimated from speed) ──────────────────────────────────────────
//
// Density follows from speed through a standard traffic-flow relation, so it obeys
// the two physical limits of a road:
//   • storage — a lane holds at most JAM_DENSITY vehicles per km (bumper to bumper);
//   • throughput — flow (density × speed) peaks at a critical speed and FALLS as traffic
//     slows further: a crawling lane holds more vehicles but passes fewer per hour.
// Congested branch: flow = W × (JAM_DENSITY − density), i.e. density = W·kj / (v + W),
// where W is how fast a stop-start wave travels back up the queue. Above the critical
// speed density tapers to zero at free flow. Counts include motorcycles, which is why
// jam density is a little above what cars alone would allow.
//
// Checked against one MMDA Metrobase camera frame at ≈17:30 on a weekday (Dec 2026):
// EDSA–Orense jammed side ≈ 55 vehicles/lane-km (± 30%), empty side ≈ 5, EDSA–Oliveros
// ≈ 30, Ortigas flyover ≈ 15. One frame is a sanity check, not a calibration.

const FLOW_PARAMS: Record<CorridorGroup, { jam: number; wave: number; critFrac: number }> = {
  mbt: { jam: 115, wave: 15, critFrac: 0.58 }, // signalised / mixed-traffic arterials
  feeder: { jam: 115, wave: 15, critFrac: 0.58 },
  expressway: { jam: 110, wave: 20, critFrac: 0.65 },
};

export function densityPerLane(id: CorridorId, speed: number) {
  const c = CORRIDOR_BY_ID[id];
  const { jam, wave, critFrac } = FLOW_PARAMS[c.group];
  const vc = c.freeFlowKmh * critFrac; // speed at which a lane passes the most vehicles
  const kc = (wave * jam) / (vc + wave); // density at that point
  if (speed <= vc) return (wave * jam) / (speed + wave);
  const f = Math.max(0, (c.freeFlowKmh - speed) / (c.freeFlowKmh - vc));
  return kc * f ** 1.5;
}

// The most vehicles one lane can pass per hour on this road (at the critical speed).
export function laneCapacity(id: CorridorId) {
  const c = CORRIDOR_BY_ID[id];
  const vc = c.freeFlowKmh * FLOW_PARAMS[c.group].critFrac;
  return densityPerLane(id, vc) * vc;
}

// Vehicles on one stretch, one direction, at time t.
export function segmentVehicles(id: CorridorId, day: DayType, dir: Direction, segIndex: number, t: number) {
  const c = CORRIDOR_BY_ID[id];
  const v = speedAt(id, day, dir, segIndex, t);
  return densityPerLane(id, v) * c.lanes * c.segments[segIndex].lengthKm;
}

// Vehicles on the whole corridor, one direction, at time t.
export function vehiclesOnRoad(id: CorridorId, day: DayType, dir: Direction, t: number) {
  return CORRIDOR_BY_ID[id].segments.reduce((s, seg) => s + segmentVehicles(id, day, dir, seg.index, t), 0);
}

// Vehicles passing a typical point per day, both directions (length-weighted average
// of the hourly flow along the corridor).
export function dailyVehicles(id: CorridorId, day: DayType) {
  let total = 0;
  for (const dir of DIRECTION_IDS) for (let h = 0; h < 24; h += 0.25) total += vehiclesPerHour(id, day, dir, h) * 0.25;
  return total;
}

// Vehicle-km driven on the corridor per day, both directions.
export function dailyVehicleKm(id: CorridorId, day: DayType) {
  const c = CORRIDOR_BY_ID[id];
  let total = 0;
  for (const dir of DIRECTION_IDS)
    for (let h = 0; h < 24; h += 0.25)
      for (const seg of c.segments) {
        const v = speedAt(id, day, dir, seg.index, h);
        total += densityPerLane(id, v) * c.lanes * seg.lengthKm * v * 0.25;
      }
  return total;
}

// A road has a reported count of vehicles USING it per day (not passing one point).
export function reportedDailyVehicles(id: CorridorId) {
  return CORRIDOR_BY_ID[id].dailyVehiclesCount;
}

// ── MBT bus lanes (assumption) ───────────────────────────────────────────────
//
// On the 7 MBT main-line corridors, a bus in its own lane isn't held up by the general
// traffic beside it, so its speed barely changes through the day. Average speed
// INCLUDING stops; it dips a little at rush hour for longer boarding. These are
// assumptions — replace with the proposal's operating speed.
export const MBT_BUS_KMH = 22;
export const MBT_BUS_PEAK_KMH = 19;

export function hasBusLane(id: CorridorId) {
  return CORRIDOR_BY_ID[id].group === 'mbt';
}

export function busSpeed(day: DayType, t: number) {
  const rush = Math.max(bell(t, 7.75, 1.6), bell(t, 18.75, 2)) * (day === 'weekday' ? 1 : 0.4);
  return MBT_BUS_KMH - (MBT_BUS_KMH - MBT_BUS_PEAK_KMH) * rush;
}

// End-to-end in-vehicle time on the bus (stops included; walking and waiting not).
export function busMinutes(id: CorridorId, day: DayType, t: number) {
  return (CORRIDOR_BY_ID[id].lengthKm / busSpeed(day, t)) * 60;
}

// ── People, not vehicles (assumptions) ───────────────────────────────────────
// Average people per vehicle in general traffic (cars and motorcycles carry 1–2; an
// assumption), and people per MBT articulated bus — the low end of the proposal's
// "140–150 passengers" (/proposal, /why). Used only for the "would fit in N buses"
// comparison.
export const PEOPLE_PER_VEHICLE = 1.5;
export const PEOPLE_PER_BUS = 140;

// The proposal's claim: "A BRT corridor can move 20,000+ passengers per hour per
// direction" (/proposal, /why). A capacity, not a forecast of riders.
export const MBT_LANE_PPHPD = 20_000;

// Vehicles per hour passing a typical point, one direction, at time t (length-weighted
// average flow along the corridor).
export function vehiclesPerHour(id: CorridorId, day: DayType, dir: Direction, t: number) {
  const c = CORRIDOR_BY_ID[id];
  let flowKm = 0;
  for (const seg of c.segments) {
    const v = speedAt(id, day, dir, seg.index, t);
    flowKm += densityPerLane(id, v) * c.lanes * v * seg.lengthKm;
  }
  return flowKm / c.lengthKm;
}

// People per hour carried by ONE general-traffic lane, in the busier direction.
export function peoplePerLaneHour(id: CorridorId, day: DayType, t: number) {
  const c = CORRIDOR_BY_ID[id];
  const flow = Math.max(...DIRECTION_IDS.map((d) => vehiclesPerHour(id, day, d, t)));
  return (flow / c.lanes) * PEOPLE_PER_VEHICLE;
}

// The most one general lane carries at any hour of the day (≈ its practical capacity).
export function peakPeoplePerLaneHour(id: CorridorId, day: DayType) {
  let best = { t: 0, v: 0 };
  for (let t = 0; t < 24; t += 0.25) {
    const v = peoplePerLaneHour(id, day, t);
    if (v > best.v) best = { t, v };
  }
  return best;
}

// ── Colour ───────────────────────────────────────────────────────────────────

// Speed → map colour, as a share of each road's speed limit (like most traffic maps),
// so a 100 km/h expressway crawling at 45 reads as congested. Ratios match EDSA's
// 8 / 15 / 25 / 38 / 50 km/h at its 60 km/h limit.
export const SPEED_STOPS: { ratio: number; color: string; label: string }[] = [
  { ratio: 8 / 60, color: '#7A1414', label: 'Standstill' },
  { ratio: 15 / 60, color: '#D92B2B', label: 'Heavy' },
  { ratio: 25 / 60, color: '#F07020', label: 'Slow' },
  { ratio: 38 / 60, color: '#F6CF2B', label: 'Moderate' },
  { ratio: 50 / 60, color: '#2D9E5F', label: 'Free flow' },
];
