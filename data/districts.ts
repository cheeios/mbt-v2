import geojson from './districts.json';

// The 4 official NCR districts (PSGC "Dist" level, per the National Capital Region's
// legislative-district grouping) — real dissolved boundary polygons, sourced from
// github.com/faeldon/philippines-json-maps (2023 PSGC, medres). Used by the /network
// map's district selector to draw an actual border and fit the viewport, rather than
// an eyeballed bounding box.
export interface District {
  id: string;
  name: string;
  sub: string; // cities/municipalities included
  ring: [number, number][]; // [lon, lat] polygon boundary, outer ring only
  bounds: [[number, number], [number, number]]; // [[west, south], [east, north]], derived from ring
}

interface RawFeature {
  properties: { id: string; name: string; sub: string };
  geometry: { type: 'Polygon'; coordinates: [number, number][][] };
}

const ringBounds = (ring: [number, number][]): [[number, number], [number, number]] => {
  let west = Infinity;
  let south = Infinity;
  let east = -Infinity;
  let north = -Infinity;
  for (const [lon, lat] of ring) {
    if (lon < west) west = lon;
    if (lon > east) east = lon;
    if (lat < south) south = lat;
    if (lat > north) north = lat;
  }
  return [
    [west, south],
    [east, north],
  ];
};

export const DISTRICTS: District[] = (geojson as unknown as { features: RawFeature[] }).features.map((f) => {
  const ring = f.geometry.coordinates[0];
  return {
    id: f.properties.id,
    name: f.properties.name,
    sub: f.properties.sub,
    ring,
    bounds: ringBounds(ring),
  };
});

// Ray-casting point-in-polygon test. `point` and `ring` are both [lon, lat].
function pointInRing(point: [number, number], ring: [number, number][]): boolean {
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const intersects = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

const orientation = (a: [number, number], b: [number, number], c: [number, number]): number =>
  Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));

function onSegment(a: [number, number], b: [number, number], c: [number, number]): boolean {
  return (
    Math.min(a[0], c[0]) <= b[0] &&
    b[0] <= Math.max(a[0], c[0]) &&
    Math.min(a[1], c[1]) <= b[1] &&
    b[1] <= Math.max(a[1], c[1])
  );
}

function segmentsIntersect(
  a: [number, number],
  b: [number, number],
  c: [number, number],
  d: [number, number]
): boolean {
  const o1 = orientation(a, b, c);
  const o2 = orientation(a, b, d);
  const o3 = orientation(c, d, a);
  const o4 = orientation(c, d, b);
  if (o1 !== o2 && o3 !== o4) return true;
  if (o1 === 0 && onSegment(a, c, b)) return true;
  if (o2 === 0 && onSegment(a, d, b)) return true;
  if (o3 === 0 && onSegment(c, a, d)) return true;
  if (o4 === 0 && onSegment(c, b, d)) return true;
  return false;
}

// True if any point of `line` falls inside `ring`, or any segment of `line` crosses
// `ring`'s boundary — i.e. the route passes through the district at all, even briefly.
// Coordinates are [lon, lat] throughout, matching the ring format above.
export function lineIntersectsRing(line: [number, number][], ring: [number, number][]): boolean {
  if (line.some((p) => pointInRing(p, ring))) return true;
  for (let i = 0; i < line.length - 1; i++) {
    for (let j = 0; j < ring.length - 1; j++) {
      if (segmentsIntersect(line[i], line[i + 1], ring[j], ring[j + 1])) return true;
    }
  }
  return false;
}
