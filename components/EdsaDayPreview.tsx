// Homepage teaser for /simulation: EDSA through a modelled day, as two coloured strips.
// Server Component — runs the traffic model at build time and hands the client strip a
// small table of numbers, so the homepage never loads the map or the model itself.
import { CORRIDOR_BY_ID, DIRECTION_IDS, SPEED_STOPS, speedAt, travelMinutes } from '@/data/traffic';
import EdsaDayStrip, { type EdsaDayData } from './EdsaDayStrip';

const STEP = 0.25; // hours between frames
const TICKS = ['Navotas', 'Monumento', 'North Avenue', 'Cubao', 'Ortigas', 'Guadalupe', 'Ayala', 'Roxas Blvd'];
// Shown on narrow screens too; the rest only when there's room.
const MAJOR = new Set(['Navotas', 'Cubao', 'Guadalupe', 'Roxas Blvd']);

function buildData(): EdsaDayData {
  const c = CORRIDOR_BY_ID.edsa;
  const frames: number[] = [];
  for (let t = 1; t <= 24 + 1e-9; t += STEP) frames.push(t);

  // Segment boundaries as a share of the route's length (north end = 0).
  let km = 0;
  const at: number[] = [0];
  for (const seg of c.segments) {
    km += seg.lengthKm;
    at.push(km / c.lengthKm);
  }
  const nodeAt = (name: string) => at[c.nodes.findIndex((n) => n.name === name)];

  return {
    frames,
    segments: c.segments.map((seg, i) => ({ start: at[i], end: at[i + 1], from: seg.from, to: seg.to })),
    speeds: Object.fromEntries(
      DIRECTION_IDS.map((d) => [
        d,
        frames.map((t) => c.segments.map((seg) => Math.round(speedAt('edsa', 'weekday', d, seg.index, t)))),
      ]),
    ) as EdsaDayData['speeds'],
    trips: Object.fromEntries(
      DIRECTION_IDS.map((d) => [d, frames.map((t) => Math.round(travelMinutes('edsa', 'weekday', d, t)))]),
    ) as EdsaDayData['trips'],
    dirs: { fwd: c.dirs.fwd.label, rev: c.dirs.rev.label },
    ends: { north: c.nodes[0].name, south: c.nodes[c.nodes.length - 1].name },
    lengthKm: Math.round(c.lengthKm),
    limit: c.freeFlowKmh,
    ticks: TICKS.map((name) => ({ name, at: nodeAt(name), major: MAJOR.has(name) })).filter((x) => x.at !== undefined),
    mrt3: { start: nodeAt('North Avenue'), end: nodeAt('Taft') },
    stops: SPEED_STOPS,
  };
}

export default function EdsaDayPreview() {
  return <EdsaDayStrip data={buildData()} />;
}
