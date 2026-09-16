import data from './transfers.json';
import { LINES } from './lines';
import { RAIL_LINES } from './rail-lines';

// A transfer is a real-world point where 2+ routes/lines physically meet, hand-picked in
// /test-map/editor's Transfer mode (e.g. "L1 Route 10 meets L1 Route 17 at X") — the MBT
// equivalent of a subway interchange station. Refs point at LINES/RAIL_LINES rather than
// duplicating their name/color, so editing a line's color or a route's name elsewhere in
// the app automatically updates every transfer badge that references it.
export type TransferRefKind = 'main' | 'sub' | 'rail';

export interface TransferRef {
  kind: TransferRefKind;
  lineId?: number; // 'main' | 'sub'
  routeCode?: string; // 'sub' only
  railId?: string; // 'rail' only
}

export interface Transfer {
  label: string | null;
  lat: number;
  lon: number;
  refs: TransferRef[];
}

export const TRANSFERS: Transfer[] = (data as { transfers: Transfer[] }).transfers;

export interface ResolvedTransferRef {
  badge: string;
  color: string;
  name: string;
}

export function resolveTransferRef(ref: TransferRef): ResolvedTransferRef | null {
  if (ref.kind === 'main') {
    const line = LINES.find((l) => l.id === ref.lineId);
    if (!line) return null;
    return { badge: String(line.id), color: line.color, name: line.name };
  }
  if (ref.kind === 'sub') {
    const line = LINES.find((l) => l.id === ref.lineId);
    const route = line?.routes.find((r) => r.c === ref.routeCode);
    if (!line || !route) return null;
    return { badge: route.c, color: line.color, name: route.n };
  }
  const rail = RAIL_LINES.find((r) => r.id === ref.railId);
  if (!rail) return null;
  return { badge: rail.name, color: rail.color, name: rail.fullName };
}

// Stable identity string for a ref — used as a <select> option value and for equality
// checks, since two refs are "the same route" iff this key matches.
export function transferRefKey(ref: TransferRef): string {
  if (ref.kind === 'main') return `main:${ref.lineId}`;
  if (ref.kind === 'sub') return `sub:${ref.lineId}:${ref.routeCode}`;
  return `rail:${ref.railId}`;
}
