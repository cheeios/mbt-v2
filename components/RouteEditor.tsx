'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Map,
  Marker,
  NavigationControl,
  LngLatBounds,
  setWorkerUrl,
  type GeoJSONSource,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { LINES } from '@/data/lines';
import { RAIL_LINES } from '@/data/rail-lines';
import { MAIN_ROUTES, SUB_ROUTES, RAIL_ROUTES, type SavedRoute } from '@/data/routes';
import { GATEWAYS, GATEWAY_LETTERS, type GatewayLetter } from '@/data/gateways';
import { CENTRAL_HUB } from '@/data/central-hub';
import { CATEGORY_COLORS, HEAT_POINTS } from '@/data/heatpoints';
import { TRANSFERS, resolveTransferRef, transferRefKey, type Transfer, type TransferRef } from '@/data/transfers';

// The actual plotted geometry for a ref, in [lon, lat] pairs, matching what /network draws —
// so picking routes in Transfer mode shows exactly where they run instead of leaving the
// user to guess an intersection point on a blank basemap. Null if that route hasn't been
// plotted yet (no saved GPS).
function refGeometry(ref: TransferRef): [number, number][] | null {
  if (ref.kind === 'main') {
    const saved = ref.lineId !== undefined ? MAIN_ROUTES[ref.lineId] : undefined;
    return saved ? saved.gps.map(([lat, lon]) => [lon, lat]) : null;
  }
  if (ref.kind === 'sub') {
    const route = SUB_ROUTES.find((r) => r.lineId === ref.lineId && r.routeCode === ref.routeCode);
    return route ? route.gps.map(([lat, lon]) => [lon, lat]) : null;
  }
  const route = RAIL_ROUTES.find((r) => r.railId === ref.railId);
  return route ? route.gps.map(([lat, lon]) => [lon, lat]) : null;
}

// See components/TestMap.tsx for why this is required under Turbopack.
setWorkerUrl('/maplibre-gl-worker.mjs');

const STYLE_URL = 'https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json';
const CENTER: [number, number] = [120.9842, 14.5995];
const ZOOM = 11;

type Category = 'commercial' | 'residential' | 'university';
type Anchor = {
  lat: number;
  lon: number;
  label: string;
  category?: Category;
  weight?: number;
  population?: number; // heat mode only — real census count backing a computed weight, if any
};
type LonLat = [number, number];
type Network = 'brt' | 'rail' | 'heat' | 'gateway' | 'hub' | 'transfer';
type GatewayPoints = Record<GatewayLetter, { lat: number; lon: number }>;

// Every route/line a transfer can reference, grouped by line for the <optgroup>s in the
// picker below — built once from static data, not per render.
interface RouteOption {
  key: string;
  ref: TransferRef;
  label: string;
}
interface RouteOptionGroup {
  label: string;
  options: RouteOption[];
}

function buildRouteOptionGroups(): RouteOptionGroup[] {
  const groups: RouteOptionGroup[] = LINES.map((l) => ({
    label: `L${l.id} — ${l.name}`,
    options: [
      { key: transferRefKey({ kind: 'main', lineId: l.id }), ref: { kind: 'main', lineId: l.id }, label: `Main Line — ${l.name}` },
      ...l.routes.map((r) => ({
        key: transferRefKey({ kind: 'sub', lineId: l.id, routeCode: r.c }),
        ref: { kind: 'sub', lineId: l.id, routeCode: r.c } as TransferRef,
        label: `${r.c} — ${r.n}${r.tertiary ? ' (tertiary)' : ''}`,
      })),
    ],
  }));
  groups.push({
    label: 'Existing Rail',
    options: RAIL_LINES.map((r) => ({
      key: transferRefKey({ kind: 'rail', railId: r.id }),
      ref: { kind: 'rail', railId: r.id },
      label: `${r.name} — ${r.fullName}${r.built ? '' : ' (not yet operational)'}`,
    })),
  });
  return groups;
}

const ROUTE_OPTION_GROUPS = buildRouteOptionGroups();
// A plain object, not a JS Map — `Map` here would shadow maplibre-gl's own `Map` class,
// which this file constructs a few lines below (`new Map({ container, ... })`).
const ROUTE_OPTIONS_BY_KEY: Record<string, RouteOption> = Object.fromEntries(
  ROUTE_OPTION_GROUPS.flatMap((g) => g.options).map((o) => [o.key, o])
);

// "residential" is the stored value (unchanged, matches saved data/heatpoints.json)
// — this only affects the display name, since a blanket "Residential" label reads
// as nearly the complement of "Commercial" in a city this dense. The point of this
// category is dense population clusters that generate real commuter demand, not
// "anywhere people live."
const CATEGORY_LABELS: Record<Category, string> = {
  commercial: 'Commercial',
  residential: 'Population Dense Area',
  university: 'University',
};

const WEIGHT_LABELS: Record<number, string> = { 1: 'Low', 2: 'Medium', 3: 'High' };

function terminalRole(index: number, count: number): 'Start' | 'End' | null {
  if (count < 2) return index === 0 ? 'Start' : null;
  if (index === 0) return 'Start';
  if (index === count - 1) return 'End';
  return null;
}

interface LineSession {
  anchors: Anchor[];
  segments: LonLat[][]; // one per consecutive anchor pair, in [lon, lat]
  useAutoPath?: boolean; // BRT only — false means segments are straight lines, not OSRM-snapped
}

const STORAGE_PREFIX = 'mbt-route-editor-v1-';

function sessionKey(lineId: number, routeCode: string | null): string {
  return routeCode ? `${lineId}-${routeCode}` : `${lineId}`;
}

function targetKey(network: Network, lineId: number, routeCode: string | null, railId: string): string {
  if (network === 'heat') return 'heat';
  return network === 'rail' ? `rail-${railId}` : sessionKey(lineId, routeCode);
}

function loadSession(key: string, fallback: LineSession): LineSession {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore corrupt storage
  }
  return fallback;
}

// Seeds a fresh (no browser session yet) BRT/rail editor target from whatever's already
// plotted and saved to data/routes/*.json — mirroring loadHeatSession/loadGatewaySession/
// loadHubSession/loadTransferSession, which all default to the real saved data instead of
// an empty canvas. Without this, any route someone else already plotted (or that this
// browser never touched) looked "not integrated" — selectable in the dropdown but blank
// on the map — even though its geometry was committed to disk.
function savedRouteToSession(saved: SavedRoute): LineSession {
  const anchors: Anchor[] = saved.anchors.map((a) => ({ lat: a.lat, lon: a.lon, label: a.label ?? '' }));
  if (anchors.length < 2) return { anchors, segments: [] };

  const lonlat: LonLat[] = saved.gps.map(([lat, lon]) => [lon, lat]);

  // Re-derive per-anchor-pair segments (needed so dragging a single anchor only re-snaps
  // its two adjacent segments) by finding, for each interior anchor, the closest point on
  // the saved path — searching forward-only from the last split so segments stay in order.
  // computeSegment's concatenated output actually repeats the anchor's coordinate exactly
  // at each internal boundary, so this normally lands on an exact match (distance 0); the
  // nearest-point search is just a robust fallback when it doesn't.
  const splitIndices: number[] = [];
  let searchStart = 0;
  for (let k = 1; k < anchors.length - 1; k++) {
    const target = anchors[k];
    let bestIdx = searchStart;
    let bestDist = Infinity;
    for (let i = searchStart; i < lonlat.length; i++) {
      const [lon, lat] = lonlat[i];
      const dist = (lon - target.lon) ** 2 + (lat - target.lat) ** 2;
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    splitIndices.push(bestIdx);
    searchStart = bestIdx;
  }

  const segments: LonLat[][] = [];
  let start = 0;
  for (const idx of splitIndices) {
    segments.push(lonlat.slice(start, idx + 1));
    start = idx;
  }
  segments.push(lonlat.slice(start));

  return { anchors, segments };
}

function saveSession(key: string, session: LineSession) {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(session));
  } catch {
    // storage full/unavailable — editing still works, just won't persist
  }
}

function defaultHeatSession(): LineSession {
  return {
    anchors: HEAT_POINTS.map((p) => ({
      lat: p.lat,
      lon: p.lon,
      label: p.label ?? '',
      category: p.category,
      weight: p.weight,
      population: p.population,
    })),
    segments: [],
  };
}

// Heat mode used to always start from an empty session (unlike gateway/hub/transfer,
// which all default from their saved data) — a real footgun: opening the editor with
// a stale cached session and saving would silently overwrite newer server-side data
// with whatever this browser last had. Defaulting to HEAT_POINTS closes that gap for
// any *fresh* session; it can't undo a session that was already cached before this fix.
function loadHeatSession(): LineSession {
  if (typeof window === 'undefined') return defaultHeatSession();
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + 'heat');
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore corrupt storage
  }
  return defaultHeatSession();
}

const GATEWAY_STORAGE_KEY = 'mbt-route-editor-v1-gateway';

function defaultGatewayPoints(): GatewayPoints {
  return Object.fromEntries(GATEWAYS.map((g) => [g.letter, { lat: g.lat, lon: g.lon }])) as GatewayPoints;
}

function loadGatewaySession(): GatewayPoints {
  const fallback = defaultGatewayPoints();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(GATEWAY_STORAGE_KEY);
    if (raw) return { ...fallback, ...JSON.parse(raw) };
  } catch {
    // ignore corrupt storage
  }
  return fallback;
}

function saveGatewaySession(points: GatewayPoints) {
  try {
    window.localStorage.setItem(GATEWAY_STORAGE_KEY, JSON.stringify(points));
  } catch {
    // storage full/unavailable — editing still works, just won't persist
  }
}

const HUB_STORAGE_KEY = 'mbt-route-editor-v1-hub';

function loadHubSession(): { lat: number; lon: number } {
  const fallback = { lat: CENTRAL_HUB.lat, lon: CENTRAL_HUB.lon };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(HUB_STORAGE_KEY);
    if (raw) return { ...fallback, ...JSON.parse(raw) };
  } catch {
    // ignore corrupt storage
  }
  return fallback;
}

function saveHubSession(point: { lat: number; lon: number }) {
  try {
    window.localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(point));
  } catch {
    // storage full/unavailable — editing still works, just won't persist
  }
}

const TRANSFER_STORAGE_KEY = 'mbt-route-editor-v1-transfer';

// Unlike heat points (which start from an empty session every time), transfers default
// to whatever's already saved in data/transfers.json — a cleared/fresh browser shouldn't
// silently wipe out previously-plotted interchanges on the next save.
function loadTransferSession(): Transfer[] {
  if (typeof window === 'undefined') return TRANSFERS;
  try {
    const raw = window.localStorage.getItem(TRANSFER_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore corrupt storage
  }
  return TRANSFERS;
}

function saveTransferSession(transfers: Transfer[]) {
  try {
    window.localStorage.setItem(TRANSFER_STORAGE_KEY, JSON.stringify(transfers));
  } catch {
    // storage full/unavailable — editing still works, just won't persist
  }
}

// Shared by the "next transfer" picker and each saved transfer's inline route editor —
// a stack of route <select>s (one per connecting route), with add/remove-slot controls.
function RoutePicker({
  refs,
  onChange,
}: {
  refs: (TransferRef | null)[];
  onChange: (refs: (TransferRef | null)[]) => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {refs.map((ref, i) => (
        <div key={i} style={{ display: 'flex', gap: 4 }}>
          <select
            value={ref ? transferRefKey(ref) : ''}
            onChange={(e) => {
              const opt = ROUTE_OPTIONS_BY_KEY[e.target.value];
              onChange(refs.map((r, idx) => (idx === i ? (opt ? opt.ref : null) : r)));
            }}
            style={{
              flex: 1,
              minWidth: 0,
              fontSize: 11,
              padding: '4px 6px',
              borderRadius: 4,
              border: '1px solid var(--border)',
              background: 'var(--bg)',
              color: 'var(--ink)',
            }}
          >
            <option value="">— Select a route —</option>
            {ROUTE_OPTION_GROUPS.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.options.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {refs.length > 2 && (
            <button
              onClick={() => onChange(refs.filter((_, idx) => idx !== i))}
              title="Remove this route"
              style={{ ...smallBtnStyle, flexShrink: 0, padding: '3px 7px' }}
            >
              ×
            </button>
          )}
        </div>
      ))}
      <button onClick={() => onChange([...refs, null])} style={{ ...smallBtnStyle, alignSelf: 'flex-start' }}>
        + Add another route
      </button>
    </div>
  );
}

async function fetchRoadSegment(a: Anchor, b: Anchor): Promise<LonLat[]> {
  const url = `https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`OSRM request failed (${res.status})`);
  const data = await res.json();
  const route = data.routes?.[0];
  if (!route) throw new Error('No road route found between those two points');
  return route.geometry.coordinates as LonLat[];
}

// Rail runs on its own dedicated right-of-way, not necessarily along a drivable road —
// so rail segments connect anchors directly instead of snapping to nearby streets.
function straightSegment(a: Anchor, b: Anchor): LonLat[] {
  return [
    [a.lon, a.lat],
    [b.lon, b.lat],
  ];
}

function computeSegment(network: Network, a: Anchor, b: Anchor, useAuto: boolean): Promise<LonLat[]> {
  return network === 'rail' || !useAuto ? Promise.resolve(straightSegment(a, b)) : fetchRoadSegment(a, b);
}

export default function RouteEditor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const anchorsRef = useRef<Anchor[]>([]);
  const segmentsRef = useRef<LonLat[][]>([]);
  const busyRef = useRef(false);
  const networkRef = useRef<Network>('brt');
  const lineIdRef = useRef(1);
  const routeCodeRef = useRef<string | null>(null);
  const railIdRef = useRef(RAIL_LINES[0].id);
  const heatCategoryRef = useRef<Category>('commercial');
  const heatWeightRef = useRef(2);
  const useAutoPathRef = useRef(true);
  const gatewayMarkersRef = useRef<Marker[]>([]);
  const gatewayPointsRef = useRef<GatewayPoints>(defaultGatewayPoints());
  const selectedGatewayRef = useRef<GatewayLetter>(GATEWAY_LETTERS[0]);
  const hubMarkerRef = useRef<Marker | null>(null);
  const hubPointRef = useRef<{ lat: number; lon: number }>({ lat: CENTRAL_HUB.lat, lon: CENTRAL_HUB.lon });
  const transferMarkersRef = useRef<Marker[]>([]);
  const transfersRef = useRef<Transfer[]>([]);
  const pendingRefsRef = useRef<(TransferRef | null)[]>([null, null]);
  const pendingLabelRef = useRef('');
  const onMapClickRef = useRef<(lngLat: { lat: number; lng: number }) => void>(() => {});

  const [network, setNetwork] = useState<Network>('brt');
  const [lineId, setLineId] = useState(1);
  const [routeCode, setRouteCode] = useState<string | null>(null);
  const [railId, setRailId] = useState(RAIL_LINES[0].id);
  const [heatCategory, setHeatCategory] = useState<Category>('commercial');
  const [heatWeight, setHeatWeight] = useState(2);
  const [useAutoPath, setUseAutoPath] = useState(true);
  const [gatewayPoints, setGatewayPoints] = useState<GatewayPoints>(defaultGatewayPoints());
  const [selectedGateway, setSelectedGateway] = useState<GatewayLetter>(GATEWAY_LETTERS[0]);
  const [hubPoint, setHubPoint] = useState<{ lat: number; lon: number }>({
    lat: CENTRAL_HUB.lat,
    lon: CENTRAL_HUB.lon,
  });
  const [anchors, setAnchors] = useState<Anchor[]>([]);
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [pendingRefs, setPendingRefs] = useState<(TransferRef | null)[]>([null, null]);
  const [pendingLabel, setPendingLabel] = useState('');
  const [transferSearch, setTransferSearch] = useState('');
  const [showGhost, setShowGhost] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const line = LINES.find((l) => l.id === lineId)!;
  const selectedRoute = routeCode ? (line.routes.find((r) => r.c === routeCode) ?? null) : null;
  const currentRail = RAIL_LINES.find((r) => r.id === railId) ?? RAIL_LINES[0];
  const activeColor = network === 'rail' ? currentRail.color : line.color;

  const updatePathSource = useCallback(() => {
    const map = mapRef.current;
    if (!map || !map.getSource('editor-path')) return;
    const coords = segmentsRef.current.flat();
    (map.getSource('editor-path') as GeoJSONSource).setData({
      type: 'Feature',
      properties: {},
      geometry: { type: 'LineString', coordinates: coords },
    });
  }, []);

  // Every BRT/rail session save goes through here so `useAutoPath` is never forgotten
  // on one call site while another remembers it.
  const saveCurrentSession = useCallback((anchors: Anchor[], segments: LonLat[][]) => {
    saveSession(targetKey(networkRef.current, lineIdRef.current, routeCodeRef.current, railIdRef.current), {
      anchors,
      segments,
      useAutoPath: useAutoPathRef.current,
    });
  }, []);

  const rebuildMarkers = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    const count = anchorsRef.current.length;
    const isHeat = networkRef.current === 'heat';
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = anchorsRef.current.map((a, i) => {
      const el = document.createElement('div');

      if (isHeat) {
        // Small in the editor — with hundreds of points, the earlier "much larger"
        // size (40-80px) buried the map under solid overlapping circles. The actual
        // blurred heatmap gradient (with its own, separate large radius) only shows
        // on /network; these are just precise click/drag targets for editing.
        const color = CATEGORY_COLORS[a.category ?? 'commercial'];
        const size = 6 + (a.weight ?? 2) * 3;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.borderRadius = '50%';
        el.style.background = color;
        el.style.opacity = '0.8';
        el.style.border = '1.5px solid #fff';
        el.style.boxShadow = '0 1px 3px rgba(0,0,0,0.35)';
        el.style.cursor = 'grab';
      } else {
        const isTerminal = terminalRole(i, count) !== null;
        const size = isTerminal ? 16 : 11;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.borderRadius = isTerminal ? '3px' : '50%';
        el.style.background = activeColor;
        el.style.border = '2px solid #fff';
        el.style.boxShadow = '0 1px 4px rgba(0,0,0,0.45)';
        el.style.cursor = 'grab';
      }

      const marker = new Marker({ element: el, draggable: true })
        .setLngLat([a.lon, a.lat])
        .addTo(map);

      marker.on('dragend', async () => {
        const { lng, lat } = marker.getLngLat();
        const updated = anchorsRef.current.map((anchor, idx) =>
          idx === i ? { ...anchor, lat, lon: lng } : anchor
        );
        anchorsRef.current = updated;
        setAnchors(updated);

        if (networkRef.current === 'heat') {
          saveSession(targetKey('heat', lineIdRef.current, routeCodeRef.current, railIdRef.current), {
            anchors: updated,
            segments: [],
          });
          return;
        }

        busyRef.current = true;
        setBusy(true);
        setError(null);
        try {
          if (i > 0)
            segmentsRef.current[i - 1] = await computeSegment(
              networkRef.current,
              updated[i - 1],
              updated[i],
              useAutoPathRef.current
            );
          if (i < updated.length - 1)
            segmentsRef.current[i] = await computeSegment(
              networkRef.current,
              updated[i],
              updated[i + 1],
              useAutoPathRef.current
            );
          updatePathSource();
          saveCurrentSession(updated, segmentsRef.current);
        } catch (err) {
          setError((err as Error).message);
        } finally {
          busyRef.current = false;
          setBusy(false);
        }
      });

      return marker;
    });
  }, [activeColor, updatePathSource, saveCurrentSession]);

  // Gateways are a fixed set of 8 named points, not a sequence — clicking the map
  // repositions whichever letter is currently selected, rather than adding a new
  // point. All 8 stay visible at once so the plotter keeps the whole set in view.
  const rebuildGatewayMarkers = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    gatewayMarkersRef.current.forEach((m) => m.remove());
    gatewayMarkersRef.current = GATEWAY_LETTERS.map((letter) => {
      const p = gatewayPointsRef.current[letter];
      const isSelected = letter === selectedGatewayRef.current;
      const s = isSelected ? 16 : 11;

      const el = document.createElement('div');
      el.style.position = 'relative';
      el.style.width = '0px';
      el.style.height = '0px';
      el.style.cursor = 'grab';

      const diamond = document.createElement('div');
      diamond.style.position = 'absolute';
      diamond.style.left = `${-s / 2}px`;
      diamond.style.top = `${-s / 2}px`;
      diamond.style.width = `${s}px`;
      diamond.style.height = `${s}px`;
      diamond.style.transform = 'rotate(45deg)';
      diamond.style.background = isSelected ? '#1A1917' : '#fff';
      diamond.style.border = `2px solid ${isSelected ? '#fff' : '#1A1917'}`;
      diamond.style.boxShadow = '0 1px 4px rgba(0,0,0,0.45)';
      el.appendChild(diamond);

      const label = document.createElement('div');
      label.textContent = letter;
      label.style.position = 'absolute';
      label.style.left = '50%';
      label.style.top = `${-s - 15}px`;
      label.style.transform = 'translateX(-50%)';
      label.style.fontFamily = "'DM Sans', sans-serif";
      label.style.fontSize = '11px';
      label.style.fontWeight = '700';
      label.style.color = isSelected ? '#1A1917' : '#6B6862';
      label.style.whiteSpace = 'nowrap';
      el.appendChild(label);

      const marker = new Marker({ element: el, draggable: true }).setLngLat([p.lon, p.lat]).addTo(map);

      marker.on('dragend', () => {
        const { lng, lat } = marker.getLngLat();
        const updated = { ...gatewayPointsRef.current, [letter]: { lat, lon: lng } };
        gatewayPointsRef.current = updated;
        setGatewayPoints(updated);
        saveGatewaySession(updated);
      });

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedGatewayRef.current = letter;
        setSelectedGateway(letter);
        rebuildGatewayMarkers();
      });

      return marker;
    });
  }, []);

  // The unified hub is a single fixed point — clicking the map (or dragging its
  // marker) always repositions the one hub, rendered as a large plain circle so
  // it reads as "the one central point" against the diamond gateway markers.
  const rebuildHubMarker = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    hubMarkerRef.current?.remove();
    const p = hubPointRef.current;
    const s = 22;

    const el = document.createElement('div');
    el.style.position = 'relative';
    el.style.width = '0px';
    el.style.height = '0px';
    el.style.cursor = 'grab';
    el.title = CENTRAL_HUB.name;

    const circle = document.createElement('div');
    circle.style.position = 'absolute';
    circle.style.left = `${-s / 2}px`;
    circle.style.top = `${-s / 2}px`;
    circle.style.width = `${s}px`;
    circle.style.height = `${s}px`;
    circle.style.borderRadius = '50%';
    circle.style.background = '#1A1917';
    circle.style.border = '3px solid #fff';
    circle.style.boxShadow = '0 1px 5px rgba(0,0,0,0.5)';
    el.appendChild(circle);

    const label = document.createElement('div');
    label.textContent = 'Grand Central';
    label.style.position = 'absolute';
    label.style.left = '50%';
    label.style.top = `${-s / 2 - 16}px`;
    label.style.transform = 'translateX(-50%)';
    label.style.fontFamily = "'DM Sans', sans-serif";
    label.style.fontSize = '11px';
    label.style.fontWeight = '700';
    label.style.color = '#1A1917';
    label.style.whiteSpace = 'nowrap';
    el.appendChild(label);

    const marker = new Marker({ element: el, draggable: true }).setLngLat([p.lon, p.lat]).addTo(map);

    marker.on('dragend', () => {
      const { lng, lat } = marker.getLngLat();
      const updated = { lat, lon: lng };
      hubPointRef.current = updated;
      setHubPoint(updated);
      saveHubSession(updated);
    });

    hubMarkerRef.current = marker;
  }, []);

  // Transfers are a growing list of independent points (like heat points), each rendered
  // as a cluster of small colored badges — one per connecting route — so the marker itself
  // previews which lines meet there, the same idea as the NYC-subway reference image.
  const rebuildTransferMarkers = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    transferMarkersRef.current.forEach((m) => m.remove());
    transferMarkersRef.current = transfersRef.current.map((t, i) => {
      const el = document.createElement('div');
      el.style.display = 'flex';
      el.style.cursor = 'grab';
      el.title = t.label || `Transfer ${i + 1}`;

      t.refs.forEach((ref, ri) => {
        const resolved = resolveTransferRef(ref);
        const dot = document.createElement('div');
        dot.style.width = '18px';
        dot.style.height = '18px';
        dot.style.borderRadius = '50%';
        dot.style.display = 'flex';
        dot.style.alignItems = 'center';
        dot.style.justifyContent = 'center';
        dot.style.background = resolved?.color ?? '#8A8884';
        dot.style.border = '2px solid #fff';
        dot.style.boxShadow = '0 1px 4px rgba(0,0,0,0.45)';
        dot.style.marginLeft = ri === 0 ? '0' : '-6px';
        dot.style.fontFamily = "'DM Sans', sans-serif";
        dot.style.fontSize = '8px';
        dot.style.fontWeight = '700';
        dot.style.color = '#fff';
        dot.textContent = resolved?.badge ?? '?';
        el.appendChild(dot);
      });

      const marker = new Marker({ element: el, draggable: true }).setLngLat([t.lon, t.lat]).addTo(map);

      marker.on('dragend', () => {
        const { lng, lat } = marker.getLngLat();
        const updated = transfersRef.current.map((tr, idx) => (idx === i ? { ...tr, lat, lon: lng } : tr));
        transfersRef.current = updated;
        setTransfers(updated);
        saveTransferSession(updated);
      });

      return marker;
    });
  }, []);

  const handleMapClick = useCallback(
    async (lngLat: { lat: number; lng: number }) => {
      if (busyRef.current) return;

      if (networkRef.current === 'gateway') {
        const letter = selectedGatewayRef.current;
        const updated = { ...gatewayPointsRef.current, [letter]: { lat: lngLat.lat, lon: lngLat.lng } };
        gatewayPointsRef.current = updated;
        setGatewayPoints(updated);
        saveGatewaySession(updated);
        rebuildGatewayMarkers();
        return;
      }

      if (networkRef.current === 'hub') {
        const updated = { lat: lngLat.lat, lon: lngLat.lng };
        hubPointRef.current = updated;
        setHubPoint(updated);
        saveHubSession(updated);
        rebuildHubMarker();
        return;
      }

      if (networkRef.current === 'transfer') {
        const refs = pendingRefsRef.current.filter((r): r is TransferRef => r !== null);
        if (refs.length < 2) {
          setError('Pick 2 or more routes above before clicking the map to place a transfer.');
          return;
        }
        const newTransfer: Transfer = {
          label: pendingLabelRef.current || null,
          lat: lngLat.lat,
          lon: lngLat.lng,
          refs,
        };
        const updated = [...transfersRef.current, newTransfer];
        transfersRef.current = updated;
        setTransfers(updated);
        setPendingLabel('');
        setError(null);
        setSaveMessage(null);
        rebuildTransferMarkers();
        saveTransferSession(updated);
        return;
      }

      const prevAnchors = anchorsRef.current;

      if (networkRef.current === 'heat') {
        const newPoint: Anchor = {
          lat: lngLat.lat,
          lon: lngLat.lng,
          label: '',
          category: heatCategoryRef.current,
          weight: heatWeightRef.current,
        };
        const newAnchors = [...prevAnchors, newPoint];
        anchorsRef.current = newAnchors;
        setAnchors(newAnchors);
        setSaveMessage(null);
        rebuildMarkers();
        saveSession(targetKey('heat', lineIdRef.current, routeCodeRef.current, railIdRef.current), {
          anchors: newAnchors,
          segments: [],
        });
        return;
      }

      const newAnchor: Anchor = {
        lat: lngLat.lat,
        lon: lngLat.lng,
        label: '',
      };
      const newAnchors = [...prevAnchors, newAnchor];
      anchorsRef.current = newAnchors;
      setAnchors(newAnchors);
      setSaveMessage(null);
      rebuildMarkers();

      if (prevAnchors.length > 0) {
        busyRef.current = true;
        setBusy(true);
        setError(null);
        try {
          const seg = await computeSegment(
            networkRef.current,
            prevAnchors[prevAnchors.length - 1],
            newAnchor,
            useAutoPathRef.current
          );
          segmentsRef.current = [...segmentsRef.current, seg];
          updatePathSource();
          saveCurrentSession(newAnchors, segmentsRef.current);
        } catch (err) {
          setError((err as Error).message);
          // Roll back the anchor we couldn't connect with a road segment.
          anchorsRef.current = prevAnchors;
          setAnchors(prevAnchors);
          rebuildMarkers();
        } finally {
          busyRef.current = false;
          setBusy(false);
        }
      } else {
        saveCurrentSession(newAnchors, segmentsRef.current);
      }
    },
    [rebuildMarkers, rebuildGatewayMarkers, rebuildHubMarker, rebuildTransferMarkers, updatePathSource, saveCurrentSession]
  );

  onMapClickRef.current = handleMapClick;

  const undo = useCallback(() => {
    if (busyRef.current || anchorsRef.current.length === 0) return;
    const newAnchors = anchorsRef.current.slice(0, -1);
    const newSegments = segmentsRef.current.slice(0, -1);
    anchorsRef.current = newAnchors;
    segmentsRef.current = newSegments;
    setAnchors(newAnchors);
    updatePathSource();
    rebuildMarkers();
    setError(null);
    setSaveMessage(null);
    saveCurrentSession(newAnchors, newSegments);
  }, [rebuildMarkers, updatePathSource, saveCurrentSession]);

  const clearAll = useCallback(() => {
    if (busyRef.current) return;
    anchorsRef.current = [];
    segmentsRef.current = [];
    setAnchors([]);
    updatePathSource();
    rebuildMarkers();
    setError(null);
    setSaveMessage(null);
    saveCurrentSession([], []);
  }, [rebuildMarkers, updatePathSource, saveCurrentSession]);

  const renameAnchor = useCallback(
    (index: number, label: string) => {
      const updated = anchorsRef.current.map((a, i) => (i === index ? { ...a, label } : a));
      anchorsRef.current = updated;
      setAnchors(updated);
      saveCurrentSession(updated, segmentsRef.current);
    },
    [saveCurrentSession]
  );

  // Toggling this re-lays every existing segment in the new mode immediately (straight
  // lines <-> OSRM-snapped) rather than just changing what future clicks do — added
  // after route 18 (Antonio Arnaiz) kept getting rerouted by OSRM's driving directions
  // to a street the plan didn't intend.
  const toggleAutoPath = useCallback(
    async (next: boolean) => {
      useAutoPathRef.current = next;
      setUseAutoPath(next);
      const anchors = anchorsRef.current;
      if (anchors.length < 2) {
        saveCurrentSession(anchors, segmentsRef.current);
        return;
      }
      busyRef.current = true;
      setBusy(true);
      setError(null);
      try {
        const newSegments: LonLat[][] = [];
        for (let i = 0; i < anchors.length - 1; i++) {
          newSegments.push(await computeSegment(networkRef.current, anchors[i], anchors[i + 1], next));
        }
        segmentsRef.current = newSegments;
        updatePathSource();
        saveCurrentSession(anchors, newSegments);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        busyRef.current = false;
        setBusy(false);
      }
    },
    [updatePathSource, saveCurrentSession]
  );

  const updateHeatPoint = useCallback(
    (index: number, patch: Partial<Pick<Anchor, 'category' | 'weight' | 'label'>>) => {
      const updated = anchorsRef.current.map((a, i) => (i === index ? { ...a, ...patch } : a));
      anchorsRef.current = updated;
      setAnchors(updated);
      rebuildMarkers();
      saveSession(targetKey('heat', lineIdRef.current, routeCodeRef.current, railIdRef.current), {
        anchors: updated,
        segments: [],
      });
    },
    [rebuildMarkers]
  );

  const removeHeatPoint = useCallback(
    (index: number) => {
      const updated = anchorsRef.current.filter((_, i) => i !== index);
      anchorsRef.current = updated;
      setAnchors(updated);
      rebuildMarkers();
      saveSession(targetKey('heat', lineIdRef.current, routeCodeRef.current, railIdRef.current), {
        anchors: updated,
        segments: [],
      });
    },
    [rebuildMarkers]
  );

  const updateTransferLabel = useCallback((index: number, label: string) => {
    const updated = transfersRef.current.map((t, i) => (i === index ? { ...t, label } : t));
    transfersRef.current = updated;
    setTransfers(updated);
    saveTransferSession(updated);
  }, []);

  const updateTransferRefs = useCallback(
    (index: number, refs: (TransferRef | null)[]) => {
      const cleaned = refs.filter((r): r is TransferRef => r !== null);
      const updated = transfersRef.current.map((t, i) => (i === index ? { ...t, refs: cleaned } : t));
      transfersRef.current = updated;
      setTransfers(updated);
      rebuildTransferMarkers();
      saveTransferSession(updated);
    },
    [rebuildTransferMarkers]
  );

  const removeTransfer = useCallback(
    (index: number) => {
      const updated = transfersRef.current.filter((_, i) => i !== index);
      transfersRef.current = updated;
      setTransfers(updated);
      rebuildTransferMarkers();
      saveTransferSession(updated);
    },
    [rebuildTransferMarkers]
  );

  // Map init — once.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new Map({
      container: containerRef.current,
      style: STYLE_URL,
      center: CENTER,
      zoom: ZOOM,
      attributionControl: { compact: true },
    });

    map.addControl(new NavigationControl({ showCompass: false }), 'bottom-right');
    map.on('click', (e) => onMapClickRef.current(e.lngLat));

    map.on('load', () => {
      map.addSource('ghost-path', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } },
      });
      map.addLayer({
        id: 'ghost-path-line',
        type: 'line',
        source: 'ghost-path',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#8A8884', 'line-width': 3, 'line-dasharray': [1, 2] },
      });

      map.addSource('editor-path', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } },
      });
      map.addLayer({
        id: 'editor-path-line',
        type: 'line',
        source: 'editor-path',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': LINES[0].color, 'line-width': 4 },
      });

      // Transfer mode's reference overlay — the actual plotted paths of whichever routes
      // are picked in the picker, each in its own line color, so the user can see where
      // they run (and where they cross) instead of guessing a click point blind.
      map.addSource('transfer-ref-routes', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      });
      map.addLayer({
        id: 'transfer-ref-routes-casing',
        type: 'line',
        source: 'transfer-ref-routes',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#fff', 'line-width': 6, 'line-opacity': 0.9 },
      });
      map.addLayer({
        id: 'transfer-ref-routes-line',
        type: 'line',
        source: 'transfer-ref-routes',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': ['get', 'color'], 'line-width': 4 },
      });

      mapRef.current = map;
      setMapReady(true);
    });

    return () => {
      markersRef.current.forEach((m) => m.remove());
      gatewayMarkersRef.current.forEach((m) => m.remove());
      hubMarkerRef.current?.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Network/line/route/rail switch — load that target's saved session + ghost reference.
  useEffect(() => {
    networkRef.current = network;
    lineIdRef.current = lineId;
    routeCodeRef.current = routeCode;
    railIdRef.current = railId;
    setError(null);
    setSaveMessage(null);

    const map = mapRef.current;

    // Gateways are a separate fixed-8-point overlay, not a brt/rail/heat session.
    if (network === 'gateway') {
      anchorsRef.current = [];
      segmentsRef.current = [];
      setAnchors([]);
      if (!map || !mapReady) return;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      hubMarkerRef.current?.remove();
      hubMarkerRef.current = null;
      transferMarkersRef.current.forEach((m) => m.remove());
      transferMarkersRef.current = [];
      map.setLayoutProperty('ghost-path-line', 'visibility', 'none');
      updatePathSource();

      const gwSession = loadGatewaySession();
      gatewayPointsRef.current = gwSession;
      setGatewayPoints(gwSession);
      rebuildGatewayMarkers();

      const pts = GATEWAY_LETTERS.map((l) => gwSession[l]);
      const bounds = pts.reduce(
        (b, p) => b.extend([p.lon, p.lat]),
        new LngLatBounds([pts[0].lon, pts[0].lat], [pts[0].lon, pts[0].lat])
      );
      map.fitBounds(bounds, { padding: 80, duration: 0 });
      return;
    }

    // The unified hub is a single fixed point, same story as gateways but with one node.
    if (network === 'hub') {
      anchorsRef.current = [];
      segmentsRef.current = [];
      setAnchors([]);
      if (!map || !mapReady) return;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      gatewayMarkersRef.current.forEach((m) => m.remove());
      gatewayMarkersRef.current = [];
      transferMarkersRef.current.forEach((m) => m.remove());
      transferMarkersRef.current = [];
      map.setLayoutProperty('ghost-path-line', 'visibility', 'none');
      updatePathSource();

      const hubSession = loadHubSession();
      hubPointRef.current = hubSession;
      setHubPoint(hubSession);
      rebuildHubMarker();

      map.flyTo({ center: [hubSession.lon, hubSession.lat], zoom: 13, duration: 0 });
      return;
    }

    // Transfers are a growing list of independent points, same story as heat points but
    // rendered as multi-route badge clusters instead of a single-category dot.
    if (network === 'transfer') {
      anchorsRef.current = [];
      segmentsRef.current = [];
      setAnchors([]);
      if (!map || !mapReady) return;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      gatewayMarkersRef.current.forEach((m) => m.remove());
      gatewayMarkersRef.current = [];
      hubMarkerRef.current?.remove();
      hubMarkerRef.current = null;
      map.setLayoutProperty('ghost-path-line', 'visibility', 'none');
      updatePathSource();

      const transferSession = loadTransferSession();
      transfersRef.current = transferSession;
      setTransfers(transferSession);
      rebuildTransferMarkers();

      if (transferSession.length > 0) {
        const first = transferSession[0];
        const bounds = transferSession.reduce(
          (b, t) => b.extend([t.lon, t.lat]),
          new LngLatBounds([first.lon, first.lat], [first.lon, first.lat])
        );
        map.fitBounds(bounds, { padding: 100, duration: 0 });
      }
      return;
    }

    gatewayMarkersRef.current.forEach((m) => m.remove());
    gatewayMarkersRef.current = [];
    hubMarkerRef.current?.remove();
    hubMarkerRef.current = null;
    transferMarkersRef.current.forEach((m) => m.remove());
    transferMarkersRef.current = [];

    const savedRoute =
      network === 'rail'
        ? RAIL_ROUTES.find((r) => r.railId === railId)
        : routeCode
          ? SUB_ROUTES.find((r) => r.lineId === lineId && r.routeCode === routeCode)
          : MAIN_ROUTES[lineId];
    const fallbackSession = savedRoute ? savedRouteToSession(savedRoute) : { anchors: [], segments: [] };
    const session =
      network === 'heat'
        ? loadHeatSession()
        : loadSession(targetKey(network, lineId, routeCode, railId), fallbackSession);
    anchorsRef.current = session.anchors;
    segmentsRef.current = session.segments;
    setAnchors(session.anchors);
    useAutoPathRef.current = session.useAutoPath ?? true;
    setUseAutoPath(session.useAutoPath ?? true);

    if (!map || !mapReady) return;

    // Rail lines have no "existing (inaccurate) path" to reference — only BRT lines do.
    const ghostCoords: LonLat[] = network === 'brt' ? line.gps.map(([lat, lon]) => [lon, lat]) : [];
    (map.getSource('ghost-path') as GeoJSONSource | undefined)?.setData({
      type: 'Feature',
      properties: {},
      geometry: { type: 'LineString', coordinates: ghostCoords },
    });
    map.setLayoutProperty(
      'ghost-path-line',
      'visibility',
      ghostCoords.length > 0 && showGhost ? 'visible' : 'none'
    );

    if (map.getLayer('editor-path-line')) {
      map.setPaintProperty('editor-path-line', 'line-color', network === 'rail' ? currentRail.color : line.color);
    }
    updatePathSource();
    rebuildMarkers();

    if (ghostCoords.length > 0) {
      const bounds = ghostCoords.reduce(
        (b, c) => b.extend(c),
        new LngLatBounds(ghostCoords[0], ghostCoords[0])
      );
      map.fitBounds(bounds, { padding: 60, duration: 0 });
    } else if (anchorsRef.current.length > 0) {
      // No ghost reference (rail) — frame whatever's already been plotted for this target instead.
      const first = anchorsRef.current[0];
      const bounds = anchorsRef.current.reduce(
        (b, a) => b.extend([a.lon, a.lat]),
        new LngLatBounds([first.lon, first.lat], [first.lon, first.lat])
      );
      map.fitBounds(bounds, { padding: 100, duration: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [network, lineId, routeCode, railId, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.getLayer('ghost-path-line')) return;
    map.setLayoutProperty('ghost-path-line', 'visibility', network === 'brt' && showGhost ? 'visible' : 'none');
  }, [showGhost, network, mapReady]);

  useEffect(() => {
    heatCategoryRef.current = heatCategory;
  }, [heatCategory]);

  useEffect(() => {
    heatWeightRef.current = heatWeight;
  }, [heatWeight]);

  useEffect(() => {
    pendingRefsRef.current = pendingRefs;
  }, [pendingRefs]);

  useEffect(() => {
    pendingLabelRef.current = pendingLabel;
  }, [pendingLabel]);

  // Draws whichever routes are currently picked in the Transfer-mode picker as colored
  // reference lines, and frames the map to them — the "load the selected routes" view.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.getSource('transfer-ref-routes')) return;

    if (network !== 'transfer') {
      (map.getSource('transfer-ref-routes') as GeoJSONSource).setData({
        type: 'FeatureCollection',
        features: [],
      });
      return;
    }

    const features = pendingRefs
      .filter((r): r is TransferRef => r !== null)
      .map((ref) => {
        const coords = refGeometry(ref);
        if (!coords || coords.length === 0) return null;
        const resolved = resolveTransferRef(ref);
        return {
          type: 'Feature' as const,
          properties: { color: resolved?.color ?? '#8A8884' },
          geometry: { type: 'LineString' as const, coordinates: coords },
        };
      })
      .filter((f): f is NonNullable<typeof f> => f !== null);

    (map.getSource('transfer-ref-routes') as GeoJSONSource).setData({
      type: 'FeatureCollection',
      features,
    });

    if (features.length > 0) {
      const allCoords = features.flatMap((f) => f.geometry.coordinates);
      const bounds = allCoords.reduce(
        (b, c) => b.extend(c as [number, number]),
        new LngLatBounds(allCoords[0] as [number, number], allCoords[0] as [number, number])
      );
      map.fitBounds(bounds, { padding: 80, duration: 400 });
    }
  }, [pendingRefs, network, mapReady]);

  // Filters by original index (not position in the filtered list) so
  // updateTransferLabel/updateTransferRefs/removeTransfer keep addressing the right
  // entry in `transfers` — with 180+ transfers, matching on the actual array index
  // matters once the visible list is a small subset of the whole thing.
  const transferSearchQuery = transferSearch.trim().toLowerCase();
  const filteredTransferIndices = transfers
    .map((_, i) => i)
    .filter((i) => {
      if (!transferSearchQuery) return true;
      const t = transfers[i];
      if (t.label?.toLowerCase().includes(transferSearchQuery)) return true;
      return t.refs.some((ref) => {
        const resolved = resolveTransferRef(ref);
        return (
          resolved?.badge.toLowerCase().includes(transferSearchQuery) ||
          resolved?.name.toLowerCase().includes(transferSearchQuery)
        );
      });
    });

  const gpsExportText = anchors.length
    ? `gps: [\n${segmentsRef.current
        .flat()
        .map(([lon, lat]) => `  [${lat}, ${lon}],`)
        .join('\n')}\n],`
    : '';

  const anchorExportText = anchors
    .map((a, i) => {
      if (network === 'heat') {
        const tag = `[${CATEGORY_LABELS[a.category ?? 'commercial']} · ${WEIGHT_LABELS[a.weight ?? 2]}]`;
        return `${i + 1}. ${tag} ${a.label || '(unnamed)'} — ${a.lat.toFixed(6)}, ${a.lon.toFixed(6)}`;
      }
      const role = terminalRole(i, anchors.length);
      return `${i + 1}. ${role ? `[${role.toUpperCase()}] ` : ''}${a.label || '(unnamed)'} — ${a.lat.toFixed(6)}, ${a.lon.toFixed(6)}`;
    })
    .join('\n');

  const gatewayExportText = GATEWAY_LETTERS.map((letter) => {
    const g = GATEWAYS.find((gw) => gw.letter === letter)!;
    const p = gatewayPoints[letter];
    return `${letter} — ${g.name} — ${p.lat.toFixed(6)}, ${p.lon.toFixed(6)}`;
  }).join('\n');

  const hubExportText = `${CENTRAL_HUB.name} — ${hubPoint.lat.toFixed(6)}, ${hubPoint.lon.toFixed(6)}`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
  };

  const canSave =
    (network === 'gateway' || network === 'hub'
      ? true
      : network === 'heat'
        ? anchors.length >= 1
        : network === 'transfer'
          ? transfers.length >= 1
          : anchors.length >= 2) &&
    !busy &&
    !saving;

  const saveRoute = useCallback(async () => {
    if (networkRef.current === 'gateway') {
      setSaving(true);
      setSaveMessage(null);
      setError(null);
      try {
        const gateways = GATEWAY_LETTERS.map((letter) => ({ letter, ...gatewayPointsRef.current[letter] }));
        const res = await fetch('/api/save-gateways', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ gateways }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
        setSaveMessage(`Saved to ${data.path}`);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setSaving(false);
      }
      return;
    }

    if (networkRef.current === 'hub') {
      setSaving(true);
      setSaveMessage(null);
      setError(null);
      try {
        const res = await fetch('/api/save-central-hub', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: CENTRAL_HUB.name, ...hubPointRef.current }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
        setSaveMessage(`Saved to ${data.path}`);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setSaving(false);
      }
      return;
    }

    if (networkRef.current === 'heat') {
      if (anchorsRef.current.length < 1) return;
      setSaving(true);
      setSaveMessage(null);
      setError(null);
      try {
        const res = await fetch('/api/save-heatpoints', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            points: anchorsRef.current.map((a) => ({
              lat: a.lat,
              lon: a.lon,
              label: a.label || null,
              category: a.category ?? 'commercial',
              weight: a.weight ?? 2,
              ...(a.population !== undefined ? { population: a.population } : {}),
            })),
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
        setSaveMessage(`Saved to ${data.path}`);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setSaving(false);
      }
      return;
    }

    if (networkRef.current === 'transfer') {
      if (transfersRef.current.length < 1) return;
      setSaving(true);
      setSaveMessage(null);
      setError(null);
      try {
        const res = await fetch('/api/save-transfers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transfers: transfersRef.current }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
        setSaveMessage(`Saved to ${data.path}`);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setSaving(false);
      }
      return;
    }

    if (anchorsRef.current.length < 2) return;
    setSaving(true);
    setSaveMessage(null);
    setError(null);
    try {
      const startAnchor = anchorsRef.current[0];
      const endAnchor = anchorsRef.current[anchorsRef.current.length - 1];
      const body: Record<string, unknown> = {
        from: startAnchor.label || null,
        to: endAnchor.label || null,
        anchors: anchorsRef.current,
        gps: segmentsRef.current.flat().map(([lon, lat]) => [lat, lon]),
      };
      if (networkRef.current === 'rail') {
        body.railId = railIdRef.current;
      } else {
        const currentLine = LINES.find((l) => l.id === lineIdRef.current)!;
        const currentRoute = routeCodeRef.current
          ? (currentLine.routes.find((r) => r.c === routeCodeRef.current) ?? null)
          : null;
        body.lineId = lineIdRef.current;
        body.routeCode = routeCodeRef.current;
        body.routeName = currentRoute?.n ?? currentLine.name;
        body.tertiary = currentRoute?.tertiary ?? false;
      }
      const res = await fetch('/api/save-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
      setSaveMessage(`Saved to ${data.path}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }, []);

  return (
    <div style={{ display: 'flex', height: '100%' }}>
      <div ref={containerRef} style={{ flex: 1, minWidth: 0 }} />

      <div
        style={{
          width: 340,
          flexShrink: 0,
          borderLeft: '1px solid var(--border)',
          background: 'var(--bg)',
          overflowY: 'auto',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div>
          <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
            Network
          </label>
          <select
            value={network}
            onChange={(e) => setNetwork(e.target.value as Network)}
            style={{
              width: '100%',
              padding: '8px 10px',
              borderRadius: 6,
              border: '1px solid var(--border)',
              background: 'var(--bg)',
              color: 'var(--ink)',
              fontSize: 14,
            }}
          >
            <option value="brt">MBT — Proposed BRT</option>
            <option value="rail">Existing Rail (LRT / MRT / NSCR)</option>
            <option value="heat">Density — Commercial / Population / University</option>
            <option value="gateway">Gateways — Provincial bus terminals</option>
            <option value="hub">Central Hub — Unified Grand Central Station</option>
            <option value="transfer">Transfers — Interchange points</option>
          </select>
        </div>

        {network === 'brt' ? (
          <>
            <div>
              <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
                Editing line
              </label>
              <select
                value={lineId}
                onChange={(e) => {
                  setLineId(Number(e.target.value));
                  setRouteCode(null);
                }}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 14,
                }}
              >
                {LINES.map((l) => (
                  <option key={l.id} value={l.id}>
                    L{l.id} — {l.name} ({l.geo})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
                Editing route
              </label>
              <select
                value={routeCode ?? 'main'}
                onChange={(e) => setRouteCode(e.target.value === 'main' ? null : e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 14,
                }}
              >
                <option value="main">Main Line — {line.name}</option>
                {line.routes.some((r) => !r.tertiary) && (
                  <optgroup label="Feeder routes">
                    {line.routes
                      .filter((r) => !r.tertiary)
                      .map((r) => (
                        <option key={r.c} value={r.c}>
                          {r.c} — {r.n}
                        </option>
                      ))}
                  </optgroup>
                )}
                {line.routes.some((r) => r.tertiary) && (
                  <optgroup label="Tertiary routes">
                    {line.routes
                      .filter((r) => r.tertiary)
                      .map((r) => (
                        <option key={r.c} value={r.c}>
                          {r.c} — {r.n}
                        </option>
                      ))}
                  </optgroup>
                )}
              </select>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--ink2)' }}>
              <input type="checkbox" checked={showGhost} onChange={(e) => setShowGhost(e.target.checked)} />
              Show existing main-line path as reference
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--ink2)' }}>
              <input
                type="checkbox"
                checked={useAutoPath}
                onChange={(e) => toggleAutoPath(e.target.checked)}
                disabled={busy}
              />
              Use auto road-snapping (uncheck for straight lines)
            </label>
            {!useAutoPath && (
              <div style={{ fontSize: 11, color: 'var(--ink3)', lineHeight: 1.5 }}>
                Segments connect anchors directly instead of following OSRM&rsquo;s driving
                directions — click closer together along curves for accuracy. Toggling this
                re-lays every existing segment on this route immediately.
              </div>
            )}
          </>
        ) : network === 'rail' ? (
          <>
            <div>
              <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
                Editing rail line
              </label>
              <select
                value={railId}
                onChange={(e) => setRailId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 14,
                }}
              >
                {RAIL_LINES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} — {r.fullName}
                    {!r.built ? ' (not yet operational)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ fontSize: 11, color: 'var(--ink3)', lineHeight: 1.5 }}>
              Rail runs on its own dedicated right-of-way, not the road network — so points connect
              with a straight line instead of snapping to nearby streets. Click waypoints closer
              together along curves for a more accurate alignment.
            </div>
          </>
        ) : network === 'heat' ? (
          <>
            <div>
              <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
                New point category
              </label>
              <select
                value={heatCategory}
                onChange={(e) => setHeatCategory(e.target.value as Category)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 14,
                }}
              >
                <option value="commercial">Commercial / Business</option>
                <option value="residential">Population Dense Area</option>
                <option value="university">University</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
                New point intensity
              </label>
              <select
                value={heatWeight}
                onChange={(e) => setHeatWeight(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 14,
                }}
              >
                <option value={1}>Low</option>
                <option value={2}>Medium</option>
                <option value={3}>High</option>
              </select>
            </div>

            <div style={{ fontSize: 11, color: 'var(--ink3)', lineHeight: 1.5 }}>
              Click anywhere to drop a point using the category/intensity above — each point is
              independent, not a connected route. Change category or intensity on an existing
              point from the list below at any time. This feeds a heatmap layer, not a line.
            </div>
          </>
        ) : network === 'gateway' ? (
          <>
            <div>
              <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
                Editing gateway
              </label>
              <select
                value={selectedGateway}
                onChange={(e) => {
                  const letter = e.target.value as GatewayLetter;
                  selectedGatewayRef.current = letter;
                  setSelectedGateway(letter);
                  rebuildGatewayMarkers();
                }}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 14,
                }}
              >
                {GATEWAYS.map((g) => (
                  <option key={g.letter} value={g.letter}>
                    {g.letter} — {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ fontSize: 11, color: 'var(--ink3)', lineHeight: 1.5 }}>
              All 8 gateways are always shown — the selected one renders dark and larger. Click
              anywhere on the map to move it there, or drag its marker directly. Pick a different
              gateway above (or click its marker on the map) before placing the next one.
            </div>
          </>
        ) : network === 'hub' ? (
          <div style={{ fontSize: 11, color: 'var(--ink3)', lineHeight: 1.5 }}>
            {CENTRAL_HUB.name} — a single unified point, distinct from the gateways. Click anywhere
            on the map to move it there, or drag its marker directly.
          </div>
        ) : (
          <>
            <div>
              <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
                Transfer name (optional)
              </label>
              <input
                value={pendingLabel}
                onChange={(e) => setPendingLabel(e.target.value)}
                placeholder="e.g. Cubao Interchange"
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 14,
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, color: 'var(--ink2)', display: 'block', marginBottom: 6 }}>
                Routes meeting here
              </label>
              <RoutePicker refs={pendingRefs} onChange={setPendingRefs} />
            </div>

            <div style={{ fontSize: 11, color: 'var(--ink3)', lineHeight: 1.5 }}>
              Pick 2 or more routes above, then click the map where they physically meet to drop a
              transfer point. Each point is independent — edit its name/routes from the list below,
              or drag its marker to reposition it.
            </div>
          </>
        )}

        {network !== 'gateway' && network !== 'hub' && network !== 'transfer' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={undo} disabled={busy || anchors.length === 0} style={btnStyle}>
              Undo last point
            </button>
            <button onClick={clearAll} disabled={busy || anchors.length === 0} style={btnStyle}>
              Clear all
            </button>
          </div>
        )}

        <div>
          <button onClick={saveRoute} disabled={!canSave} style={{ ...btnStyle, flex: 'none', width: '100%' }}>
            {saving
              ? 'Saving…'
              : network === 'heat'
                ? 'Save points to /data'
                : network === 'gateway'
                  ? 'Save gateways to /data'
                  : network === 'hub'
                    ? 'Save hub to /data'
                    : network === 'transfer'
                      ? 'Save transfers to /data'
                      : 'Save route to /data'}
          </button>
          <div style={{ fontSize: 10, color: 'var(--ink3)', marginTop: 4, fontFamily: 'monospace' }}>
            {network === 'heat' ? (
              '→ data/heatpoints.json (all points, overwritten each save)'
            ) : network === 'gateway' ? (
              '→ data/gateways.json (all 8 gateways, overwritten each save)'
            ) : network === 'hub' ? (
              '→ data/central-hub.json (overwritten each save)'
            ) : network === 'transfer' ? (
              '→ data/transfers.json (all transfers, overwritten each save)'
            ) : (
              <>
                → data/routes/
                {network === 'rail' ? `rail-${railId}` : `line${lineId}${routeCode ? `-${routeCode}` : ''}`}.json
                {network === 'brt' && selectedRoute?.tertiary && '  (tertiary)'}
              </>
            )}
          </div>
        </div>

        {busy && (
          <div style={{ fontSize: 12, color: 'var(--ink2)' }}>
            {network === 'rail' ? 'Connecting…' : 'Snapping to road…'}
          </div>
        )}
        {error && <div style={{ fontSize: 12, color: '#D92B2B' }}>{error}</div>}
        {saveMessage && <div style={{ fontSize: 12, color: 'var(--ink2)' }}>{saveMessage}</div>}

        {network === 'brt' || network === 'rail' ? (
          <div style={{ fontSize: 12, color: 'var(--ink3)', lineHeight: 1.5 }}>
            {network === 'rail'
              ? 'Click the map to add waypoints in order — each new click connects to the previous point with a straight line.'
              : 'Click the map to add waypoints in order — each new click auto-snaps to the road from the previous point.'}{' '}
            Drag a pin to adjust it (adjacent segments re-snap automatically). The first point is
            always Start, the last is always End.
          </div>
        ) : null}

        {network === 'gateway' && (
          <div>
            <div style={{ fontSize: 12, color: 'var(--ink2)', marginBottom: 6 }}>Gateways (8)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 280, overflowY: 'auto' }}>
              {GATEWAYS.map((g) => {
                const p = gatewayPoints[g.letter];
                const isSelected = g.letter === selectedGateway;
                return (
                  <button
                    key={g.letter}
                    onClick={() => {
                      selectedGatewayRef.current = g.letter;
                      setSelectedGateway(g.letter);
                      rebuildGatewayMarkers();
                    }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      gap: 2,
                      textAlign: 'left',
                      padding: '6px 8px',
                      borderRadius: 6,
                      border: `1px solid ${isSelected ? 'var(--ink)' : 'var(--border)'}`,
                      background: isSelected ? 'var(--bg2)' : 'var(--bg)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink)' }}>{g.letter}</span>
                      <span style={{ fontSize: 12, color: 'var(--ink)' }}>{g.name}</span>
                      {!g.built && (
                        <span style={{ fontSize: 9, color: 'var(--ink3)' }}>(proposed)</span>
                      )}
                    </div>
                    <div style={{ fontSize: 10, fontFamily: 'monospace', color: 'var(--ink3)' }}>
                      {p.lat.toFixed(6)}, {p.lon.toFixed(6)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {network === 'hub' && (
          <div>
            <div style={{ fontSize: 12, color: 'var(--ink2)', marginBottom: 6 }}>Central hub</div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                padding: '6px 8px',
                borderRadius: 6,
                border: '1px solid var(--ink)',
                background: 'var(--bg2)',
              }}
            >
              <span style={{ fontSize: 12, color: 'var(--ink)' }}>{CENTRAL_HUB.name}</span>
              <span style={{ fontSize: 10, fontFamily: 'monospace', color: 'var(--ink3)' }}>
                {hubPoint.lat.toFixed(6)}, {hubPoint.lon.toFixed(6)}
              </span>
            </div>
          </div>
        )}

        {network === 'transfer' && (
          <div>
            <div style={{ fontSize: 12, color: 'var(--ink2)', marginBottom: 6 }}>
              Transfers ({transferSearchQuery ? `${filteredTransferIndices.length} of ${transfers.length}` : transfers.length})
            </div>
            <input
              value={transferSearch}
              onChange={(e) => setTransferSearch(e.target.value)}
              placeholder="Search by name, route number, or route name…"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                marginBottom: 8,
                fontSize: 12,
                padding: '6px 8px',
                borderRadius: 4,
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                color: 'var(--ink)',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 320, overflowY: 'auto' }}>
              {filteredTransferIndices.length === 0 && (
                <div style={{ fontSize: 11, color: 'var(--ink3)' }}>No transfers match &ldquo;{transferSearch}&rdquo;.</div>
              )}
              {filteredTransferIndices.map((i) => {
                const t = transfers[i];
                return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    padding: 8,
                    borderRadius: 6,
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ display: 'flex', flexShrink: 0 }}>
                      {t.refs.map((ref, ri) => {
                        const resolved = resolveTransferRef(ref);
                        return (
                          <span
                            key={ri}
                            title={resolved?.name}
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 8,
                              fontWeight: 700,
                              color: '#fff',
                              background: resolved?.color ?? '#8A8884',
                              border: '2px solid var(--bg)',
                              boxShadow: '0 0 0 1px var(--border)',
                              marginLeft: ri === 0 ? 0 : -6,
                            }}
                          >
                            {resolved?.badge}
                          </span>
                        );
                      })}
                    </div>
                    <input
                      value={t.label ?? ''}
                      placeholder={`Transfer ${i + 1}`}
                      onChange={(e) => updateTransferLabel(i, e.target.value)}
                      style={{
                        flex: 1,
                        minWidth: 0,
                        fontSize: 12,
                        padding: '4px 6px',
                        borderRadius: 4,
                        border: '1px solid var(--border)',
                        background: 'var(--bg)',
                        color: 'var(--ink)',
                      }}
                    />
                    <button
                      onClick={() => removeTransfer(i)}
                      title="Remove transfer"
                      style={{ ...smallBtnStyle, flexShrink: 0, padding: '3px 7px' }}
                    >
                      ×
                    </button>
                  </div>
                  <RoutePicker refs={t.refs} onChange={(refs) => updateTransferRefs(i, refs)} />
                  <div style={{ fontSize: 10, fontFamily: 'monospace', color: 'var(--ink3)' }}>
                    {t.lat.toFixed(6)}, {t.lon.toFixed(6)}
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        )}

        {network !== 'gateway' && network !== 'hub' && network !== 'transfer' && (
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink2)', marginBottom: 6 }}>
            {network === 'heat' ? `Points (${anchors.length})` : `Waypoints (${anchors.length})`}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 240, overflowY: 'auto' }}>
            {network === 'heat'
              ? anchors.map((a, i) => (
                  <div key={i} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        flexShrink: 0,
                        background: CATEGORY_COLORS[a.category ?? 'commercial'],
                        border: '2px solid var(--bg)',
                        boxShadow: '0 0 0 1px var(--border)',
                      }}
                    />
                    <select
                      value={a.category ?? 'commercial'}
                      onChange={(e) => updateHeatPoint(i, { category: e.target.value as Category })}
                      style={{
                        fontSize: 11,
                        padding: '3px 4px',
                        borderRadius: 4,
                        border: '1px solid var(--border)',
                        background: 'var(--bg)',
                        color: 'var(--ink)',
                      }}
                    >
                      <option value="commercial">Commercial</option>
                      <option value="residential">Pop. Dense</option>
                      <option value="university">University</option>
                    </select>
                    <select
                      value={a.weight ?? 2}
                      onChange={(e) => updateHeatPoint(i, { weight: Number(e.target.value) })}
                      style={{
                        fontSize: 11,
                        padding: '3px 4px',
                        borderRadius: 4,
                        border: '1px solid var(--border)',
                        background: 'var(--bg)',
                        color: 'var(--ink)',
                      }}
                    >
                      <option value={1}>Low</option>
                      <option value={2}>Med</option>
                      <option value={3}>High</option>
                    </select>
                    <input
                      value={a.label}
                      placeholder={`Point ${i + 1}`}
                      onChange={(e) => updateHeatPoint(i, { label: e.target.value })}
                      style={{
                        flex: 1,
                        minWidth: 0,
                        fontSize: 12,
                        padding: '4px 6px',
                        borderRadius: 4,
                        border: '1px solid var(--border)',
                        background: 'var(--bg)',
                        color: 'var(--ink)',
                      }}
                    />
                    <button
                      onClick={() => removeHeatPoint(i)}
                      title="Remove point"
                      style={{ ...smallBtnStyle, flexShrink: 0, padding: '3px 7px' }}
                    >
                      ×
                    </button>
                  </div>
                ))
              : anchors.map((a, i) => {
                  const role = terminalRole(i, anchors.length);
                  return (
                    <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <div
                        title={role ?? `Point ${i + 1}`}
                        style={{
                          width: 20,
                          height: 20,
                          flexShrink: 0,
                          borderRadius: role ? 4 : '50%',
                          background: activeColor,
                          border: '2px solid var(--bg)',
                          boxShadow: '0 0 0 1px var(--border)',
                        }}
                      />
                      {role && (
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            color: 'var(--ink3)',
                            flexShrink: 0,
                          }}
                        >
                          {role}
                        </span>
                      )}
                      <input
                        value={a.label}
                        placeholder={`Point ${i + 1}`}
                        onChange={(e) => renameAnchor(i, e.target.value)}
                        style={{
                          flex: 1,
                          minWidth: 0,
                          fontSize: 12,
                          padding: '4px 6px',
                          borderRadius: 4,
                          border: '1px solid var(--border)',
                          background: 'var(--bg)',
                          color: 'var(--ink)',
                        }}
                      />
                    </div>
                  );
                })}
          </div>
        </div>
        )}

        {network === 'gateway' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'var(--ink2)' }}>Gateway reference (name + coords)</span>
              <button onClick={() => copyToClipboard(gatewayExportText)} style={smallBtnStyle}>
                Copy
              </button>
            </div>
            <textarea
              readOnly
              value={gatewayExportText}
              style={{
                width: '100%',
                height: 160,
                fontSize: 11,
                fontFamily: 'monospace',
                padding: 8,
                borderRadius: 6,
                border: '1px solid var(--border)',
                background: 'var(--bg2)',
                color: 'var(--ink)',
                resize: 'vertical',
              }}
            />
          </div>
        )}

        {network === 'hub' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'var(--ink2)' }}>Hub reference (name + coords)</span>
              <button onClick={() => copyToClipboard(hubExportText)} style={smallBtnStyle}>
                Copy
              </button>
            </div>
            <textarea
              readOnly
              value={hubExportText}
              style={{
                width: '100%',
                height: 60,
                fontSize: 11,
                fontFamily: 'monospace',
                padding: 8,
                borderRadius: 6,
                border: '1px solid var(--border)',
                background: 'var(--bg2)',
                color: 'var(--ink)',
                resize: 'vertical',
              }}
            />
          </div>
        )}

        {network !== 'gateway' && network !== 'hub' && anchors.length > 0 && (
          <>
            {network !== 'heat' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: 'var(--ink2)' }}>
                    {network === 'brt' && !routeCode
                      ? 'gps array (paste into data/lines.ts)'
                      : 'gps array (road-snapped geometry)'}
                  </span>
                  <button onClick={() => copyToClipboard(gpsExportText)} style={smallBtnStyle}>
                    Copy
                  </button>
                </div>
                <textarea
                  readOnly
                  value={gpsExportText}
                  style={{
                    width: '100%',
                    height: 140,
                    fontSize: 11,
                    fontFamily: 'monospace',
                    padding: 8,
                    borderRadius: 6,
                    border: '1px solid var(--border)',
                    background: 'var(--bg2)',
                    color: 'var(--ink)',
                    resize: 'vertical',
                  }}
                />
              </div>
            )}

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: 'var(--ink2)' }}>
                  {network === 'heat' ? 'Points reference (category, intensity, coords)' : 'Waypoint reference (names + coords)'}
                </span>
                <button onClick={() => copyToClipboard(anchorExportText)} style={smallBtnStyle}>
                  Copy
                </button>
              </div>
              <textarea
                readOnly
                value={anchorExportText}
                style={{
                  width: '100%',
                  height: 120,
                  fontSize: 11,
                  fontFamily: 'monospace',
                  padding: 8,
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--bg2)',
                  color: 'var(--ink)',
                  resize: 'vertical',
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  flex: 1,
  padding: '8px 10px',
  borderRadius: 6,
  border: '1px solid var(--border)',
  background: 'var(--bg2)',
  color: 'var(--ink)',
  fontSize: 12,
  cursor: 'pointer',
};

const smallBtnStyle: React.CSSProperties = {
  padding: '3px 8px',
  borderRadius: 4,
  border: '1px solid var(--border)',
  background: 'var(--bg2)',
  color: 'var(--ink)',
  fontSize: 11,
  cursor: 'pointer',
};
