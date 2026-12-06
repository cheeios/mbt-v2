'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Map,
  Marker,
  Popup,
  NavigationControl,
  LngLatBounds,
  setWorkerUrl,
  type ExpressionSpecification,
  type GeoJSONSource,
  type MapLayerMouseEvent,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MdPlayArrow, MdPause, MdDirectionsBus, MdExpandMore, MdChevronRight, MdTune, MdLink } from 'react-icons/md';
import { LINES } from '@/data/lines';
import { RAIL_LINES, MRT3_DESIGN_PPHPD, MRT3_MAX_PPHPD } from '@/data/rail';
import {
  CORRIDORS,
  CORRIDOR_BY_ID,
  DIRECTION_IDS,
  EDSA_DAILY_VEHICLES,
  SPEED_STOPS,
  corridorSpeed,
  dailyVehicles,
  busMinutes,
  busSpeed,
  hasBusLane,
  MBT_BUS_KMH,
  MBT_BUS_PEAK_KMH,
  PEOPLE_PER_BUS,
  MBT_LANE_PPHPD,
  peoplePerLaneHour,
  peakPeoplePerLaneHour,
  PEOPLE_PER_VEHICLE,
  reportedDailyVehicles,
  dailyVehicleKm,
  segmentVehicles,
  speedAt,
  travelMinutes,
  vehiclesOnRoad,
  type CorridorGroup,
  type CorridorId,
  type DayType,
} from '@/data/traffic';

// See components/TestMap.tsx for why this is required under Turbopack.
setWorkerUrl('/maplibre-gl-worker.mjs');

const LIGHT_STYLE = 'https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json';
const DARK_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json';

const T_MIN = 1;
const T_MAX = 24;
const HOURS_PER_SECOND = 1.2; // at 1×, a full day in ~20 s
const PLAYBACK_RATES = [0.5, 0.75, 1, 1.5];

type LabelAnchor = 'left' | 'right' | 'top' | 'bottom';
interface LabelPlace {
  anchor: LabelAnchor;
  offset: [number, number];
}

// Stop labels, keyed `${corridor}:${node}`. East of the line by default, above or below
// on east–west stretches so the text never sits on the coloured line.
const NODE_LABELS: Record<string, LabelPlace> = {
  'edsa:Navotas': { anchor: 'right', offset: [-12, 0] },
  'edsa:Monumento': { anchor: 'bottom', offset: [0, -10] },
  'edsa:Balintawak': { anchor: 'bottom', offset: [0, -10] },
  'edsa:North Avenue': { anchor: 'left', offset: [12, 0] },
  'edsa:Cubao': { anchor: 'left', offset: [12, 0] },
  'edsa:Ortigas': { anchor: 'left', offset: [12, 0] },
  'edsa:Guadalupe': { anchor: 'left', offset: [12, 0] },
  'edsa:Ayala': { anchor: 'left', offset: [12, 0] },
  'edsa:Taft': { anchor: 'top', offset: [0, 10] },
  'edsa:Roxas Blvd': { anchor: 'right', offset: [-12, 0] },
  'nlex:Balagtas': { anchor: 'right', offset: [-12, 0] },
  'nlex:Bocaue': { anchor: 'left', offset: [12, 0] },
  'nlex:Meycauayan': { anchor: 'left', offset: [12, 0] },
  'skyway:Quirino': { anchor: 'right', offset: [-16, 0] },
  'slex:Alabang': { anchor: 'left', offset: [18, 0] },
  'slex:Santa Rosa': { anchor: 'left', offset: [14, 0] },
  'slex:Calamba': { anchor: 'left', offset: [14, 0] },
  'quezon:LTO Novaliches': { anchor: 'left', offset: [12, 0] },
  'quezon:Metropolitan Theater': { anchor: 'right', offset: [-12, 0] },
  'c5:Libis': { anchor: 'left', offset: [12, 0] },
  'osmena:SM Center Muntinlupa': { anchor: 'right', offset: [-12, 0] },
  'roxas:PITX': { anchor: 'right', offset: [-12, 0] },
  'aurora:Sumulong Highway': { anchor: 'left', offset: [12, 0] },
  'ortigas:Taytay Rotonda Monument': { anchor: 'top', offset: [0, 10] },
};

// Road-name tags, placed beside one of the corridor's nodes (by name, or by position
// along the corridor when given as a fraction).
// Where each rail line's name tag sits (a station on the line) and which way it points.
const RAIL_TAGS: Record<string, { station: string; anchor: LabelPlace['anchor']; offset: [number, number] }> = {
  lrt1: { station: 'Abad Santos', anchor: 'right', offset: [-10, 0] },
  lrt2: { station: 'Santolan', anchor: 'top', offset: [0, 10] },
  mrt3: { station: 'Boni', anchor: 'right', offset: [-10, 0] },
  mrt7: { station: 'Batasan', anchor: 'left', offset: [10, 0] },
  subway: { station: 'Bonifacio Global City', anchor: 'left', offset: [10, 0] },
  nscr: { station: 'Bicutan', anchor: 'left', offset: [10, 0] },
};

const CORRIDOR_TAGS: Partial<Record<CorridorId, { node: string | number } & LabelPlace>> = {
  edsa: { node: 'Kamuning', anchor: 'left', offset: [14, 0] },
  // MBT tags sit toward each line's outer end, where the roads have spread apart.
  quezon: { node: 0.15, anchor: 'left', offset: [14, 0] },
  c5: { node: 0.8, anchor: 'left', offset: [14, 0] },
  osmena: { node: 0.85, anchor: 'right', offset: [-14, 0] },
  roxas: { node: 0.75, anchor: 'right', offset: [-14, 0] },
  aurora: { node: 0.9, anchor: 'bottom', offset: [0, -10] },
  ortigas: { node: 0.85, anchor: 'top', offset: [0, 10] },
  nlex: { node: 'Marilao', anchor: 'right', offset: [-14, 0] },
  harbor: { node: 'Karuhatan', anchor: 'right', offset: [-14, 0] },
  connector: { node: 'España', anchor: 'right', offset: [-14, 0] },
  mindanao: { node: 'Mindanao Ave.', anchor: 'left', offset: [14, 0] },
  skyway: { node: 'G. Araneta', anchor: 'right', offset: [-16, 0] },
  slex: { node: 'Carmona', anchor: 'left', offset: [14, 0] },
};

// Skyway's at-grade/elevated stretch shares SLEX's alignment from Magallanes to Alabang,
// so Skyway's pair is pushed further out to sit beside SLEX's rather than on top of it.
const LANE_OFFSET: Partial<Record<CorridorId, number>> = { skyway: 2.7 };
// Secondary routes are drawn thinner, closer to the centreline, and underneath.
const FEEDER_WIDTH = 0.55;
const FEEDER_OFFSET = 0.6;

const GROUPS: { id: CorridorGroup; label: string }[] = [
  { id: 'mbt', label: 'MBT main-line corridors' },
  { id: 'expressway', label: 'Expressways' },
  { id: 'feeder', label: 'Secondary routes' },
];

const SPEED_COLOR: ExpressionSpecification = [
  'interpolate',
  ['linear'],
  ['get', 'ratio'],
  ...SPEED_STOPS.flatMap((s) => [s.ratio, s.color]),
] as ExpressionSpecification;

export function formatClock(t: number) {
  let hh = Math.floor(t);
  let mm = Math.round((t - hh) * 60);
  if (mm === 60) {
    hh += 1;
    mm = 0;
  }
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function formatMinutes(m: number) {
  const r = Math.round(m);
  return r >= 60 ? `${Math.floor(r / 60)} h ${String(r % 60).padStart(2, '0')} min` : `${r} min`;
}

// Estimates: round to 3 significant figures so they don't look more precise than they are.
function formatCount(n: number) {
  const mag = n >= 1000 ? 10 ** (Math.floor(Math.log10(n)) - 2) : 10;
  return (Math.round(n / mag) * mag).toLocaleString('en-US');
}

function formatCompact(n: number) {
  return n >= 1000 ? `${Math.round(n / 1000).toLocaleString('en-US')}k` : String(Math.round(n));
}

// With bus lanes on, MBT corridors' two directions spread apart to leave room for the
// bus lane drawn down the middle.
const BUS_GAP_OFFSET = 1.9;

function buildFeatures(day: DayType, t: number, showBus: boolean): GeoJSON.FeatureCollection {
  const features: GeoJSON.Feature[] = [];
  for (const c of CORRIDORS) {
    for (const seg of c.segments) {
      for (const dir of DIRECTION_IDS) {
        // Geometry runs in travel direction; a positive line-offset then puts each
        // direction on its right-hand side, matching right-hand traffic.
        const fwd = dir === 'fwd';
        const speed = speedAt(c.id, day, dir, seg.index, t);
        features.push({
          type: 'Feature',
          properties: {
            corridor: c.id,
            road: c.fullName ? `${c.name} · ${c.fullName}` : c.name,
            limit: c.freeFlowKmh,
            lane:
              c.group === 'feeder'
                ? FEEDER_OFFSET
                : showBus && c.group === 'mbt'
                  ? BUS_GAP_OFFSET
                  : (LANE_OFFSET[c.id] ?? 1),
            w: c.group === 'feeder' ? FEEDER_WIDTH : 1,
            sort: c.group === 'feeder' ? 0 : 1,
            dir: c.dirs[dir].label,
            from: fwd ? seg.from : seg.to,
            to: fwd ? seg.to : seg.from,
            speed,
            ratio: speed / c.freeFlowKmh,
            vehicles: segmentVehicles(c.id, day, dir, seg.index, t),
          },
          geometry: { type: 'LineString', coordinates: fwd ? seg.coords : [...seg.coords].reverse() },
        });
      }
    }
  }
  return { type: 'FeatureCollection', features };
}

function boundsOf(ids: CorridorId[]) {
  const coords = ids.flatMap((id) => CORRIDOR_BY_ID[id].segments.flatMap((s) => s.coords));
  return coords.reduce((b, c) => b.extend(c), new LngLatBounds(coords[0], coords[0]));
}

// Below this zoom only the road-name tags show; stop names would pile up.
const STOP_LABEL_MIN_ZOOM = 10.3;
// …and below this one (a phone's whole-region view) the road tags go too.
const ROAD_TAG_MIN_ZOOM = 8.6;

const FIT_PADDING = { top: 70, bottom: 50, left: 90, right: 90 };
const ALL_IDS = CORRIDORS.map((c) => c.id);

// Secondary routes, grouped under the MBT line they feed.
const FEEDER_LINES = LINES.map((line) => ({
  line,
  routes: CORRIDORS.filter((c) => c.group === 'feeder' && c.parentLine === line.id),
})).filter((g) => g.routes.length > 0);

// Shareable views: /simulation?road=edsa&t=17:30&day=weekend (all optional).
function parseClock(v: string | null) {
  if (!v) return null;
  const m = /^(\d{1,2})(?::(\d{2}))?$/.exec(v.trim());
  if (!m) return null;
  const h = Number(m[1]) + Number(m[2] ?? 0) / 60;
  return h >= T_MIN && h <= T_MAX ? h : null;
}

export default function TrafficSim() {
  const params = useSearchParams();
  const initialRoad = params.get('road');
  const startRoad = initialRoad && initialRoad in CORRIDOR_BY_ID ? (initialRoad as CorridorId) : null;
  const startRoadRef = useRef(startRoad); // read once, by the map-init effect
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [t, setT] = useState(() => parseClock(params.get('t')) ?? 7.5);
  const [day, setDay] = useState<DayType>(() => (params.get('day') === 'weekend' ? 'weekend' : 'weekday'));
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [visible, setVisible] = useState<Record<CorridorId, boolean>>(
    () => Object.fromEntries(ALL_IDS.map((id) => [id, true])) as Record<CorridorId, boolean>,
  );
  const [chartId, setChartId] = useState<CorridorId>(startRoad ?? 'edsa');
  const [copied, setCopied] = useState(false);
  const [zoom, setZoom] = useState(0);
  const [showBus, setShowBus] = useState(true);
  // Rail starts hidden so the roads read first; ?rail=1 (and copied links) turn it on.
  const [showRail, setShowRail] = useState(() => params.get('rail') === '1');
  const [panelOpen, setPanelOpen] = useState(true);
  // Which road groups are expanded in the table (MBT corridors open by default).
  const [openGroups, setOpenGroups] = useState<Record<CorridorGroup, boolean>>({
    mbt: true,
    expressway: false,
    feeder: false,
  });

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';

    const map = new Map({
      container: containerRef.current,
      style: dark ? DARK_STYLE : LIGHT_STYLE,
      bounds: boundsOf(startRoadRef.current ? [startRoadRef.current] : ALL_IDS),
      fitBoundsOptions: { padding: FIT_PADDING },
      maxZoom: 15,
      attributionControl: { compact: true },
    });
    map.addControl(new NavigationControl({ showCompass: false }), 'bottom-right');
    mapRef.current = map;
    map.on('zoomend', () => setZoom(map.getZoom()));

    const popup = new Popup({ closeButton: false, closeOnClick: false, offset: 10 });

    map.on('load', () => {
      // Filled by the [t, day, mapReady] effect as soon as mapReady flips.
      map.addSource('traffic', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });

      // Zoom-interpolated width, multiplied per feature by its `w` (thinner secondary routes).
      const scaled = (stops: number[]): ExpressionSpecification => {
        const out: unknown[] = ['interpolate', ['linear'], ['zoom']];
        for (let i = 0; i < stops.length; i += 2) out.push(stops[i], ['*', stops[i + 1], ['get', 'w']]);
        return out as ExpressionSpecification;
      };
      const width = scaled([9, 2.5, 13, 7, 15, 12]);
      const offset: ExpressionSpecification = [
        'interpolate',
        ['linear'],
        ['zoom'],
        9,
        ['*', 1.4, ['get', 'lane']],
        13,
        ['*', 4.2, ['get', 'lane']],
        15,
        ['*', 7, ['get', 'lane']],
      ];

      map.addLayer({
        id: 'traffic-casing',
        type: 'line',
        source: 'traffic',
        layout: { 'line-cap': 'round', 'line-join': 'round', 'line-sort-key': ['get', 'sort'] },
        paint: {
          'line-color': dark ? '#1C1A18' : '#FFFFFF',
          'line-width': scaled([9, 4.5, 13, 10, 15, 16]),
          'line-offset': offset,
        },
      });
      map.addLayer({
        id: 'traffic',
        type: 'line',
        source: 'traffic',
        layout: { 'line-cap': 'round', 'line-join': 'round', 'line-sort-key': ['get', 'sort'] },
        paint: { 'line-color': SPEED_COLOR, 'line-width': width, 'line-offset': offset },
      });

      // MBT bus lanes: down the middle of each main-line corridor, in neutral ink with
      // white dashes so they read as a special lane, not as a speed on the colour scale.
      map.addSource('bus-lanes', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: CORRIDORS.filter((c) => c.group === 'mbt').map((c) => ({
            type: 'Feature',
            properties: { corridor: c.id, road: c.name },
            geometry: { type: 'MultiLineString', coordinates: c.segments.map((seg) => seg.coords) },
          })),
        },
      });
      const busInk = dark ? '#F0EDE8' : '#1A1917';
      const busBg = dark ? '#1C1A18' : '#FFFFFF';
      map.addLayer({
        id: 'bus-casing',
        type: 'line',
        source: 'bus-lanes',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': busBg, 'line-width': ['interpolate', ['linear'], ['zoom'], 9, 2.5, 13, 6, 15, 9] },
      });
      map.addLayer({
        id: 'bus-lane',
        type: 'line',
        source: 'bus-lanes',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': busInk, 'line-width': ['interpolate', ['linear'], ['zoom'], 9, 1.4, 13, 3.5, 15, 5.5] },
      });
      map.addLayer({
        id: 'bus-dash',
        type: 'line',
        source: 'bus-lanes',
        paint: {
          'line-color': busBg,
          'line-width': ['interpolate', ['linear'], ['zoom'], 9, 0.5, 13, 1, 15, 1.5],
          'line-dasharray': [2, 3],
        },
      });

      // Rail: one violet ink for every line (identity comes from the line tags), kept off
      // the red→green speed scale. It never changes colour — trains don't sit in traffic.
      const railInk = dark ? '#B69CFF' : '#5B21B6';
      map.addSource('rail', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: RAIL_LINES.map((l) => ({
            type: 'Feature',
            properties: { line: l.name, status: l.status },
            geometry: { type: 'MultiLineString', coordinates: l.segments },
          })),
        },
      });
      map.addSource('rail-stations', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: RAIL_LINES.flatMap((l) =>
            l.stations.map((st) => ({
              type: 'Feature' as const,
              properties: { line: l.name, name: st.name, status: l.status },
              geometry: { type: 'Point' as const, coordinates: st.coord },
            })),
          ),
        },
      });
      const running: ExpressionSpecification = ['==', ['get', 'status'], 'running'];
      const building: ExpressionSpecification = ['==', ['get', 'status'], 'construction'];
      map.addLayer({
        id: 'rail-casing',
        type: 'line',
        source: 'rail',
        filter: running,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': busBg, 'line-width': ['interpolate', ['linear'], ['zoom'], 9, 3.5, 13, 6.5, 15, 9] },
      });
      map.addLayer({
        id: 'rail-line',
        type: 'line',
        source: 'rail',
        filter: running,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': railInk, 'line-width': ['interpolate', ['linear'], ['zoom'], 9, 2, 13, 3.5, 15, 5] },
      });
      map.addLayer({
        id: 'rail-building',
        type: 'line',
        source: 'rail',
        filter: building,
        paint: {
          'line-color': railInk,
          'line-opacity': 0.75,
          'line-width': ['interpolate', ['linear'], ['zoom'], 9, 1.5, 13, 2.5, 15, 3.5],
          'line-dasharray': [2, 2],
        },
      });
      map.addLayer({
        id: 'rail-stations',
        type: 'circle',
        source: 'rail-stations',
        minzoom: 10.5,
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 10.5, 2.5, 13, 4.5, 15, 6],
          'circle-color': ['case', running, busBg, busBg],
          'circle-stroke-color': railInk,
          'circle-stroke-width': ['case', running, 2, 1.2],
          'circle-opacity': 1,
        },
      });

      const addLabel = (
        corridor: CorridorId,
        coord: [number, number],
        text: string,
        place: LabelPlace,
        cls: string,
        swatch?: string,
      ) => {
        const el = document.createElement('div');
        el.className = `${cls} sim-c-${corridor}`;
        if (swatch) {
          const dot = document.createElement('span');
          dot.className = 'sim-road-tag-swatch';
          dot.style.background = swatch;
          el.appendChild(dot);
        }
        el.appendChild(document.createTextNode(text));
        new Marker({ element: el, anchor: place.anchor, offset: place.offset }).setLngLat(coord).addTo(map);
      };
      for (const c of CORRIDORS) {
        for (const node of c.nodes) {
          const place = NODE_LABELS[`${c.id}:${node.name}`];
          if (place) addLabel(c.id, node.coord, node.name, place, 'sim-node-label');
        }
        const tag = CORRIDOR_TAGS[c.id];
        if (!tag) continue;
        const at =
          typeof tag.node === 'number'
            ? c.nodes[Math.round(tag.node * (c.nodes.length - 1))]
            : c.nodes.find((n) => n.name === tag.node);
        if (at) addLabel(c.id, at.coord, c.name, tag, 'sim-road-tag', c.color);
      }
      for (const l of RAIL_LINES) {
        const tag = RAIL_TAGS[l.id];
        const at = tag && l.stations.find((st) => st.name === tag.station);
        if (!tag || !at) continue;
        const el = document.createElement('div');
        el.className = l.status === 'running' ? 'sim-rail-tag' : 'sim-rail-tag building';
        el.textContent = l.status === 'running' ? l.name : `${l.name} · building`;
        new Marker({ element: el, anchor: tag.anchor, offset: tag.offset }).setLngLat(at.coord).addTo(map);
      }

      map.on('mousemove', 'traffic', (e) => {
        const f = e.features?.[0];
        if (!f) return;
        map.getCanvas().style.cursor = 'pointer';
        const p = f.properties as {
          road: string;
          dir: string;
          from: string;
          to: string;
          speed: number;
          limit: number;
          vehicles: number;
        };
        popup
          .setLngLat(e.lngLat)
          .setHTML(
            `<div class="sim-popup"><strong>${p.road}: ${p.from} → ${p.to}</strong><br>${p.dir} · ${Math.round(
              p.speed,
            )} km/h <span style="opacity:.6">(limit ${p.limit})</span><br>≈ ${formatCount(
              p.vehicles,
            )} vehicles on this stretch</div>`,
          )
          .addTo(map);
      });
      const railPopup = (html: string) => (e: MapLayerMouseEvent) => {
        const f = e.features?.[0];
        if (!f) return;
        map.getCanvas().style.cursor = 'pointer';
        popup.setLngLat(e.lngLat).setHTML(html.replace(/\{(\w+)\}/g, (_, k) => String(f.properties?.[k] ?? ''))).addTo(map);
      };
      const railNote = (status: string) =>
        status === 'running'
          ? 'Running · same timetable all day, unaffected by road traffic'
          : 'Under construction';
      map.on('mousemove', 'rail-line', (e) => railPopup(`<div class="sim-popup"><strong>{line}</strong><br>${railNote('running')}</div>`)(e));
      map.on('mousemove', 'rail-building', (e) => railPopup(`<div class="sim-popup"><strong>{line}</strong><br>${railNote('construction')}</div>`)(e));
      map.on('mousemove', 'rail-stations', (e) =>
        railPopup(
          `<div class="sim-popup"><strong>{name}</strong><br>{line}${
            e.features?.[0]?.properties?.status === 'running' ? '' : ' · under construction'
          }</div>`,
        )(e),
      );
      for (const l of ['rail-line', 'rail-building', 'rail-stations'])
        map.on('mouseleave', l, () => {
          map.getCanvas().style.cursor = '';
          popup.remove();
        });
      map.on('mouseleave', 'traffic', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
      });

      setZoom(map.getZoom());
      setMapReady(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // The map is rebuilt in 5-minute steps of simulated time rather than every animation
  // frame: ~1,800 features is a lot to re-send per frame, and colours barely move in 5 min.
  const mapT = Math.round(t * 12) / 12;
  useEffect(() => {
    const src = mapRef.current?.getSource('traffic') as GeoJSONSource | undefined;
    if (mapReady && src) src.setData(buildFeatures(day, mapT, showBus));
  }, [mapT, day, mapReady, showBus]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    for (const l of ['bus-casing', 'bus-lane', 'bus-dash']) map.setLayoutProperty(l, 'visibility', showBus ? 'visible' : 'none');
  }, [showBus, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    for (const l of ['rail-casing', 'rail-line', 'rail-building', 'rail-stations'])
      map.setLayoutProperty(l, 'visibility', showRail ? 'visible' : 'none');
  }, [showRail, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const shown = ALL_IDS.filter((id) => visible[id]);
    const filter = ['in', ['get', 'corridor'], ['literal', shown]] as ExpressionSpecification;
    map.setFilter('traffic', filter);
    map.setFilter('traffic-casing', filter);
    for (const l of ['bus-casing', 'bus-lane', 'bus-dash']) map.setFilter(l, filter);
  }, [visible, mapReady]);

  // The map fills the space the panel leaves; tell MapLibre once the layout has settled.
  useEffect(() => {
    const raf = requestAnimationFrame(() => mapRef.current?.resize());
    return () => cancelAnimationFrame(raf);
  }, [panelOpen]);

  const togglePlay = () => {
    if (!playing && t >= T_MAX) setT(T_MIN);
    setPlaying((p) => !p);
  };

  // Playback: advance the clock, wrapping 24:00 → 01:00.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setT((prev) => {
        const next = prev + dt * HOURS_PER_SECOND * rate;
        return next > T_MAX ? T_MIN + (next - T_MAX) : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, rate]);

  // Link to what's on screen now: the road in the chart, the clock and the day.
  const chartName = CORRIDOR_BY_ID[chartId].name;
  const copyLink = async () => {
    // Built by hand so the time reads 17:30 rather than 17%3A30 when pasted.
    const query = `road=${chartId}&t=${formatClock(t)}${day === 'weekend' ? '&day=weekend' : ''}${showRail ? '&rail=1' : ''}`;
    const url = `${window.location.origin}/simulation?${query}`;
    window.history.replaceState(null, '', `/simulation?${query}`);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link', url);
    }
  };

  // Links like /simulation#lane-compare: the panel renders on the client, so scroll there
  // once the map is up (the browser's own jump happens before the panel exists).
  useEffect(() => {
    if (!mapReady || !window.location.hash) return;
    const el = document.getElementById(window.location.hash.slice(1));
    const panel = el?.closest('.sim-panel');
    // Scroll the panel only, so the fixed site nav never covers the target; undo the
    // browser's own window jump to the anchor.
    if (!el || !panel) return;
    window.scrollTo({ top: 0 });
    panel.scrollTop += el.getBoundingClientRect().top - panel.getBoundingClientRect().top - 12;
  }, [mapReady]);

  const focus = (ids: CorridorId[]) => {
    setChartId(ids[0]);
    setVisible((v) => ({ ...v, ...Object.fromEntries(ids.map((id) => [id, true])) }));
    mapRef.current?.fitBounds(boundsOf(ids), { padding: FIT_PADDING, duration: 800 });
  };
  const setMany = (ids: CorridorId[], on: boolean) =>
    setVisible((v) => ({ ...v, ...Object.fromEntries(ids.map((id) => [id, on])) }));

  const seek = (v: number) => {
    setPlaying(false);
    setT(v);
  };

  const shownIds = ALL_IDS.filter((id) => visible[id]);
  const onRoad = (id: CorridorId) => DIRECTION_IDS.reduce((s, d) => s + vehiclesOnRoad(id, day, d, t), 0);
  const totalOnRoad = shownIds.reduce((s, id) => s + onRoad(id), 0);


  return (
    <div className={panelOpen ? 'sim-root' : 'sim-root panel-hidden'}>
      <style>{SIM_CSS}</style>

      {/* Labels of hidden roads are hidden via these classes (see .sim-map.hide-*) */}
      <div
        className={[
          'sim-map',
          zoom < STOP_LABEL_MIN_ZOOM ? 'far' : '',
          zoom < ROAD_TAG_MIN_ZOOM ? 'farther' : '',
          showRail ? '' : 'hide-rail',
          ...ALL_IDS.filter((id) => !visible[id]).map((id) => `hide-${id}`),
        ].join(' ')}
      >
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
        {!panelOpen && (
          <div className="sim-map-dock">
            <button type="button" className="sim-play sim-play-sm" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <MdPause size={18} /> : <MdPlayArrow size={18} />}
            </button>
            <button type="button" className="sim-dock-btn" onClick={() => setPanelOpen(true)} aria-expanded={false} aria-controls="sim-panel">
              <MdTune size={16} aria-hidden /> Show panel
            </button>
          </div>
        )}
        <div className="sim-map-hud" aria-hidden>
          {/* The caveat sits in the clock box so any screenshot of the map carries it. */}
          <div className="sim-map-clock">
            {formatClock(t)}
            <span className="sim-map-modelled">Modelled · not live data</span>
          </div>
          <div className="sim-map-count">
            <b>≈ {formatCount(totalOnRoad)}</b>
            <span>vehicles on {shownIds.length === ALL_IDS.length ? 'these roads' : 'shown roads'}</span>
            <span className="sim-map-people">
              carrying ≈ {formatCount(totalOnRoad * PEOPLE_PER_VEHICLE)} people, about{' '}
              {formatCount((totalOnRoad * PEOPLE_PER_VEHICLE) / PEOPLE_PER_BUS)} busloads
            </span>
          </div>
        </div>
      </div>

      <aside className="sim-panel" id="sim-panel" hidden={!panelOpen}>
        <div className="sim-head">
          <h1 className="sim-title">Metro Manila Traffic Simulation</h1>
          <span className="sim-badge">Modelled</span>
          <button
            type="button"
            className="sim-hide-btn"
            onClick={() => setPanelOpen(false)}
            aria-expanded={true}
            aria-controls="sim-panel"
            aria-label="Hide panel"
            title="Hide panel"
          >
            <MdChevronRight size={20} aria-hidden />
          </button>
        </div>
        <p className="sim-sub">
          Today&rsquo;s traffic on the 7 MBT main-line corridors, their secondary routes and the
          NLEX–Skyway–SLEX expressways, hour by hour. Press play to watch a day go by.
        </p>

        <div className="sim-clock-row">
          <button
            type="button"
            className="sim-play"
            onClick={togglePlay}
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? <MdPause size={22} /> : <MdPlayArrow size={22} />}
          </button>
          <div className="sim-clock" aria-live="off">
            {formatClock(t)}
          </div>
          <div className="sim-seg" role="group" aria-label="Day type">
            {(['weekday', 'weekend'] as DayType[]).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={day === d}
                className={day === d ? 'on' : ''}
                onClick={() => setDay(d)}
              >
                {d === 'weekday' ? 'Weekday' : 'Weekend'}
              </button>
            ))}
          </div>
        </div>

        <input
          className="sim-slider"
          type="range"
          min={T_MIN}
          max={T_MAX}
          step={0.25}
          value={t}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Time of day"
          aria-valuetext={formatClock(t)}
        />
        <div className="sim-ticks" aria-hidden>
          <span>01:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>24:00</span>
        </div>

        <div className="sim-rate-row">
          <span className="sim-rate-label" id="sim-rate-label">
            Playback speed
          </span>
          <div className="sim-seg" role="group" aria-labelledby="sim-rate-label">
            {PLAYBACK_RATES.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={rate === r}
                className={rate === r ? 'on' : ''}
                onClick={() => setRate(r)}
              >
                {r}×
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="sim-share" onClick={copyLink}>
          <MdLink size={16} aria-hidden />
          {copied ? 'Link copied' : `Copy link to ${chartName} at ${formatClock(t)}`}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Link copied to clipboard' : ''}
        </span>

        <table className="sim-trips">
          <caption>Trip time end to end by car, and by MBT bus where there&rsquo;s a bus lane</caption>
          <thead>
            <tr>
              <th scope="col">Road</th>
              <th scope="col">
                <span className="sim-swatch sim-swatch-fwd" />
                One way
              </th>
              <th scope="col">
                <span className="sim-swatch sim-swatch-rev" />
                Other way
              </th>
            </tr>
          </thead>
          {GROUPS.map((g) => {
            const members = CORRIDORS.filter((c) => c.group === g.id);
            const onCount = members.filter((c) => visible[c.id]).length;
            const allOn = onCount === members.length;
            const open = openGroups[g.id];
            const groupVehicles = members.reduce((sum, c) => sum + (visible[c.id] ? onRoad(c.id) : 0), 0);
            return (
              <tbody key={g.id}>
                <tr className={open ? 'sim-group-row open' : 'sim-group-row'}>
                  <th scope="rowgroup" colSpan={3}>
                    <div className="sim-group-head">
                      <input
                        type="checkbox"
                        checked={allOn}
                        ref={(el) => {
                          if (el) el.indeterminate = onCount > 0 && !allOn;
                        }}
                        onChange={(e) => setMany(members.map((c) => c.id), e.target.checked)}
                        aria-label={`Show all ${g.label}`}
                      />
                      <button
                        type="button"
                        className="sim-group-toggle"
                        aria-expanded={open}
                        onClick={() => setOpenGroups((o) => ({ ...o, [g.id]: !o[g.id] }))}
                      >
                        <span className="sim-group-name">{g.label}</span>
                        <span className="sim-group-summary">
                          {g.id === 'feeder' ? `${members.length} routes` : `${members.length} roads`}
                          {onCount > 0 && ` · ≈ ${formatCount(groupVehicles)} vehicles`}
                        </span>
                        <MdExpandMore className="sim-group-chevron" size={18} aria-hidden />
                      </button>
                    </div>
                  </th>
                </tr>
                {open && g.id === 'feeder' &&
                  FEEDER_LINES.map(({ line, routes }) => {
                    const ids = routes.map((c) => c.id);
                    const on = ids.filter((id) => visible[id]).length;
                    const km = routes.reduce((sum, c) => sum + c.lengthKm, 0);
                    // Average speed over every route both ways: total distance ÷ total time.
                    const hours = routes.reduce(
                      (sum, c) => sum + DIRECTION_IDS.reduce((h, d) => h + travelMinutes(c.id, day, d, t) / 60, 0),
                      0,
                    );
                    return (
                      <tr key={line.id} className={on ? '' : 'off'}>
                        <th scope="row">
                          <label className="sim-check">
                            <input
                              type="checkbox"
                              checked={on === ids.length}
                              ref={(el) => {
                                if (el) el.indeterminate = on > 0 && on < ids.length;
                              }}
                              onChange={(e) => setMany(ids, e.target.checked)}
                              aria-label={`Show ${line.name} secondary routes on the map`}
                            />
                            <span className="sim-line-dot" style={{ background: line.color }} />
                            <button type="button" className="sim-road-btn" onClick={() => focus(ids)}>
                              {line.name}
                            </button>
                          </label>
                          <div className="sim-trip-note">
                            {routes.length} routes · {Math.round(km)} km
                          </div>
                          <div className="sim-trip-veh">≈ {formatCount(ids.reduce((sum, id) => sum + onRoad(id), 0))} vehicles</div>
                        </th>
                        <td colSpan={2}>
                          <div className="sim-trip-time">avg {Math.round((2 * km) / hours)} km/h</div>
                          <div className="sim-trip-note">all routes, both ways</div>
                        </td>
                      </tr>
                    );
                  })}
                {open && g.id !== 'feeder' && members.map((c) => {
                  const first = c.nodes[0].name;
                  const last = c.nodes[c.nodes.length - 1].name;
                  return (
                    <tr key={c.id} className={visible[c.id] ? '' : 'off'}>
                      <th scope="row">
                        <label className="sim-check">
                          <input
                            type="checkbox"
                            checked={visible[c.id]}
                            onChange={(e) => setVisible((v) => ({ ...v, [c.id]: e.target.checked }))}
                            aria-label={`Show ${c.name} on the map`}
                          />
                          {c.color && <span className="sim-line-dot" style={{ background: c.color }} />}
                          <button type="button" className="sim-road-btn" onClick={() => focus([c.id])}>
                            {c.name}
                          </button>
                        </label>
                        <div className="sim-trip-note">
                          {first} ↔ {last} · {Math.round(c.lengthKm)} km
                        </div>
                        <div className="sim-trip-veh">≈ {formatCount(onRoad(c.id))} vehicles</div>
                      </th>
                      {DIRECTION_IDS.map((d) => (
                        <td key={d}>
                          <div className="sim-trip-time">{formatMinutes(travelMinutes(c.id, day, d, t))}</div>
                          <div className="sim-trip-note">
                            {c.dirs[d].short} · {Math.round(corridorSpeed(c.id, day, d, t))} km/h
                          </div>
                          {hasBusLane(c.id) && <BusCompare car={travelMinutes(c.id, day, d, t)} bus={busMinutes(c.id, day, t)} />}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            );
          })}
        </table>

        <PeopleCard vehicles={totalOnRoad} t={t} />

        <LaneCard id={chartId} day={day} t={t} />

        <SpeedLegend />

        <label className="sim-check sim-bus-toggle">
          <input type="checkbox" checked={showBus} onChange={(e) => setShowBus(e.target.checked)} />
          <span className="sim-bus-swatch" aria-hidden />
          <span>
            Show MBT bus lanes
            <span className="sim-trip-note">
              {' '}
              — dedicated, ~{MBT_BUS_KMH} km/h with stops ({MBT_BUS_PEAK_KMH} at rush hour)
            </span>
          </span>
        </label>

        <label className="sim-check sim-bus-toggle">
          <input type="checkbox" checked={showRail} onChange={(e) => setShowRail(e.target.checked)} />
          <span className="sim-rail-swatch" aria-hidden />
          <span>
            Show rail lines
            <span className="sim-trip-note">
              {' '}
              — LRT-1, LRT-2, MRT-3 running; dashed: MRT-7, Subway, North–South Commuter Railway under construction
            </span>
          </span>
        </label>

        <DayChart id={chartId} onPick={setChartId} day={day} t={t} onSeek={seek} />

        <p className="sim-note">
          <strong>Illustrative model, not live or historical data.</strong> Speeds are generated from typical
          patterns: heavier traffic towards the city in the morning and away from it in the evening, a busy
          midday, near free flow before dawn, and slower traffic at known bottlenecks, interchanges and toll
          plazas. Vehicle counts follow from those speeds, each road&rsquo;s lanes and a standard
          traffic-flow relation that respects how many vehicles a lane can hold and pass per hour (a crawling
          lane holds more but passes fewer); they include motorcycles and were checked against an MMDA
          Metrobase camera view of EDSA at evening rush hour. For EDSA, MMDA&rsquo;s reported{' '}
          {formatCount(EDSA_DAILY_VEHICLES)} vehicles a day is read as vehicles using the road, most for only part
          of it. MBT bus times
          assume a dedicated lane averaging {MBT_BUS_KMH} km/h including stops ({MBT_BUS_PEAK_KMH} km/h at
          rush hour), in-vehicle time only. &ldquo;People&rdquo; assumes {PEOPLE_PER_VEHICLE} people per
          vehicle and {PEOPLE_PER_BUS} per articulated MBT bus. The MBT corridors and secondary routes show today&rsquo;s mixed
          traffic on the streets each MBT line and feeder would use; secondary routes are split into ~1 km
          stretches. Measured data will replace the model. Expressway alignments: © OpenStreetMap
          contributors.
        </p>
      </aside>
    </div>
  );
}

function BusCompare({ car, bus }: { car: number; bus: number }) {
  const diff = Math.round(car - bus);
  return (
    <div className="sim-trip-bus">
      <div className="sim-trip-bus-time">
        <MdDirectionsBus size={12} aria-hidden /> {formatMinutes(bus)}
        <span className="sr-only"> by MBT bus</span>
      </div>
      <div className="sim-trip-note">
        {diff === 0 ? 'same as car' : diff > 0 ? `${diff} min faster` : `${-diff} min slower`}
      </div>
    </div>
  );
}

function PeopleCard({ vehicles, t }: { vehicles: number; t: number }) {
  const people = vehicles * PEOPLE_PER_VEHICLE;
  const buses = people / PEOPLE_PER_BUS;
  return (
    <section className="sim-people" aria-labelledby="sim-people-title">
      <h2 id="sim-people-title" className="sim-legend-title">
        People, not vehicles
      </h2>
      <div className="sim-people-row">
        <div>
          <div className="sim-people-num">≈ {formatCount(vehicles)}</div>
          <div className="sim-trip-note">vehicles on the road at {formatClock(t)}</div>
        </div>
        <div>
          <div className="sim-people-num">≈ {formatCount(people)}</div>
          <div className="sim-trip-note">people in them</div>
        </div>
        <div>
          <div className="sim-people-num">≈ {formatCount(buses)}</div>
          <div className="sim-trip-note">buses would carry them all</div>
        </div>
      </div>
      <p className="sim-trip-note sim-people-foot">
        Assumes {PEOPLE_PER_VEHICLE} people per vehicle and {PEOPLE_PER_BUS} per articulated MBT bus. An equivalence, not a
        forecast: it shows how much road space each person takes, not how many would switch.
      </p>
    </section>
  );
}

// One general-traffic lane vs one MBT bus lane, in people per hour. Follows the road
// picked in the chart when it has a bus lane, otherwise EDSA.
function LaneCard({ id, day, t }: { id: CorridorId; day: DayType; t: number }) {
  const cid: CorridorId = hasBusLane(id) ? id : 'edsa';
  const name = CORRIDOR_BY_ID[cid].name;
  const now = peoplePerLaneHour(cid, day, t);
  const peak = peakPeoplePerLaneHour(cid, day);
  const rows: { label: string; v: number; text: string; kind: 'car' | 'bus' | 'rail'; max?: number }[] = [
    { label: `One general lane on ${name}, at ${formatClock(t)}`, v: now, text: `≈ ${formatCount(now)}`, kind: 'car' },
    { label: `…at its busiest (${formatClock(peak.t || 24)})`, v: peak.v, text: `≈ ${formatCount(peak.v)}`, kind: 'car' },
    { label: 'One MBT bus lane (proposal)', v: MBT_LANE_PPHPD, text: `${formatCount(MBT_LANE_PPHPD)}+`, kind: 'bus' },
    {
      label: 'MRT-3, one rail line (as built → expandable)',
      v: MRT3_DESIGN_PPHPD,
      max: MRT3_MAX_PPHPD,
      text: `${formatCount(MRT3_DESIGN_PPHPD)} → ${formatCount(MRT3_MAX_PPHPD)}`,
      kind: 'rail',
    },
  ];
  const pct = (v: number) => `${r1(Math.min(100, (v / MRT3_MAX_PPHPD) * 100))}%`;
  return (
    <section className="sim-people" id="lane-compare" aria-labelledby="sim-lane-title">
      <h2 id="sim-lane-title" className="sim-legend-title">
        One lane, compared — people per hour
      </h2>
      <div className="sim-bars">
        {rows.map((r) => (
          <div key={r.label} className="sim-bar-row">
            <div className="sim-bar-label">
              <span>{r.label}</span>
              <b>{r.text}</b>
            </div>
            <div className="sim-bar-track">
              {r.max && <div className="sim-bar sim-bar-rail-max" style={{ width: pct(r.max) }} />}
              <div className={`sim-bar sim-bar-${r.kind}`} style={{ width: pct(r.v) }} />
            </div>
          </div>
        ))}
      </div>
      <p className="sim-people-lead">
        A bus lane can move about {Math.round(MBT_LANE_PPHPD / peak.v)}× what a general lane on {name} carries
        even at its busiest.
      </p>
      <p className="sim-trip-note sim-people-foot">
        General lanes: modelled, busier direction, {PEOPLE_PER_VEHICLE} people per vehicle. MBT: the
        proposal&rsquo;s stated capacity of {formatCount(MBT_LANE_PPHPD)}+ passengers per hour per direction.
        MRT-3: built for {formatCount(MRT3_DESIGN_PPHPD)}, expandable to {formatCount(MRT3_MAX_PPHPD)} with longer,
        more frequent trains. All are capacities — what each can carry, not how many ride today.
      </p>
    </section>
  );
}

function SpeedLegend() {
  // An ordinal legend: stops are evenly spaced, labelled by meaning rather than km/h,
  // since each road is coloured against its own speed limit.
  const n = SPEED_STOPS.length - 1;
  const gradient = SPEED_STOPS.map((s, i) => `${s.color} ${(i / n) * 100}%`).join(', ');
  return (
    <div className="sim-legend">
      <div className="sim-legend-title">Speed compared with the road&rsquo;s limit</div>
      <div className="sim-legend-bar" style={{ background: `linear-gradient(to right, ${gradient})` }} />
      <div className="sim-legend-words">
        {SPEED_STOPS.map((s) => (
          <span key={s.label}>{s.label}</span>
        ))}
      </div>
    </div>
  );
}

// ── One corridor through the day: vehicles, speed or trip time ───────────────

type ChartMode = 'vehicles' | 'speed' | 'trip';
type SeriesId = 'fwd' | 'rev' | 'bus';

const CHART_MODES: { id: ChartMode; label: string; title: string }[] = [
  { id: 'vehicles', label: 'Vehicles', title: 'Vehicles on the road through the day' },
  { id: 'speed', label: 'Speed', title: 'Average speed through the day (km/h)' },
  { id: 'trip', label: 'Trip time', title: 'Trip time end to end (minutes)' },
];

const CW = 340;
const CH = 150;
const M = { top: 12, right: 10, bottom: 22, left: 36 };
// Chart coordinates are rounded to 0.1 px: server and browser can differ in the last
// floating-point digit, which would otherwise trip React's hydration check.
const r1 = (n: number) => Math.round(n * 10) / 10;
const x = (h: number) => r1(M.left + ((h - T_MIN) / (T_MAX - T_MIN)) * (CW - M.left - M.right));

function niceMax(v: number) {
  const p = 10 ** Math.floor(Math.log10(v));
  const m = [1, 2, 2.5, 5, 10].find((s) => s * p >= v)!;
  return m * p;
}

function DayChart({
  id,
  onPick,
  day,
  t,
  onSeek,
}: {
  id: CorridorId;
  onPick: (id: CorridorId) => void;
  day: DayType;
  t: number;
  onSeek: (t: number) => void;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [mode, setMode] = useState<ChartMode>('vehicles');
  const corridor = CORRIDOR_BY_ID[id];
  // The bus has no vehicle count of its own here, so it joins the speed and trip charts only.
  const withBus = hasBusLane(id) && mode !== 'vehicles';

  const seriesMeta = useMemo(() => {
    const dirs = DIRECTION_IDS.map((d) => ({ id: d as SeriesId, ...corridor.dirs[d] }));
    return withBus ? [...dirs, { id: 'bus' as SeriesId, label: 'MBT bus (own lane)', short: 'Bus' }] : dirs;
  }, [corridor, withBus]);

  const valueAt = useMemo(
    () => (s: SeriesId, h: number) => {
      if (s === 'bus') return mode === 'speed' ? busSpeed(day, h) : busMinutes(id, day, h);
      if (mode === 'speed') return corridorSpeed(id, day, s, h);
      if (mode === 'trip') return travelMinutes(id, day, s, h);
      return vehiclesOnRoad(id, day, s, h);
    },
    [id, day, mode],
  );

  const { series, yMax } = useMemo(() => {
    const hours: number[] = [];
    for (let h = T_MIN; h <= T_MAX + 1e-9; h += 0.25) hours.push(h);
    const raw = seriesMeta.map((m) => ({ m, pts: hours.map((h) => ({ h, v: valueAt(m.id, h) })) }));
    const peak = Math.max(...raw.flatMap((r) => r.pts.map((p) => p.v)));
    const top = mode === 'speed' ? Math.ceil(corridor.freeFlowKmh / 20) * 20 : niceMax(peak * 1.05);
    const yy = (v: number) => M.top + (1 - v / top) * (CH - M.top - M.bottom);
    return {
      yMax: top,
      series: raw.map(({ m, pts }) => {
        // Direct labels: the bus at a fixed late-evening point; cars at their worst moment
        // (slowest for speed, busiest or longest otherwise).
        const key =
          m.id === 'bus'
            ? pts.find((p) => p.h >= 21.5)!
            : pts.reduce((a, b) => ((mode === 'speed' ? b.v < a.v : b.v > a.v) ? b : a));
        return {
          ...m,
          key,
          path: pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.h).toFixed(1)},${yy(p.v).toFixed(1)}`).join(''),
        };
      }),
    };
  }, [seriesMeta, valueAt, mode, corridor]);

  const y = (v: number) => r1(M.top + (1 - v / yMax) * (CH - M.top - M.bottom));
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);

  const toHour = (clientX: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    const px = ((clientX - r.left) / r.width) * CW;
    const h = T_MIN + ((px - M.left) / (CW - M.left - M.right)) * (T_MAX - T_MIN);
    return Math.min(T_MAX, Math.max(T_MIN, Math.round(h * 4) / 4));
  };

  // Car labels go below the line for speed (at its dip) and above it otherwise (at its
  // peak); if the two car labels would collide, the first flips to the other side.
  const [a, b] = series;
  const close = Math.abs(x(a.key.h) - x(b.key.h)) < 28;
  const below = mode === 'speed';
  const labelY = (s: (typeof series)[number], i: number) => {
    if (s.id === 'bus') return y(s.key.v) - 7;
    const flip = close && i === 0;
    return below !== flip ? y(s.key.v) + 14 : y(s.key.v) - 8;
  };

  const hv = hover;
  const hoverVals = hv === null ? null : seriesMeta.map((m) => ({ ...m, v: valueAt(m.id, hv) }));
  const fmt = (v: number) =>
    mode === 'speed' ? `${Math.round(v)} km/h` : mode === 'trip' ? formatMinutes(v) : `≈ ${formatCount(v)}`;
  const tick = (v: number) => (mode === 'vehicles' ? formatCompact(v) : String(Math.round(v)));
  const modeMeta = CHART_MODES.find((m) => m.id === mode)!;

  return (
    <figure className="sim-chart">
      <figcaption className="sim-chart-title">{modeMeta.title}</figcaption>
      <div className="sim-chart-controls">
        <select
          className="sim-select"
          value={id}
          onChange={(e) => onPick(e.target.value as CorridorId)}
          aria-label="Road shown in chart"
        >
          {GROUPS.filter((g) => g.id !== 'feeder').map((g) => (
            <optgroup key={g.id} label={g.label}>
              {CORRIDORS.filter((c) => c.group === g.id).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </optgroup>
          ))}
          {FEEDER_LINES.map(({ line, routes }) => (
            <optgroup key={line.id} label={`${line.name} — secondary`}>
              {routes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} · {c.fullName}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <div className="sim-seg" role="group" aria-label="Chart measure">
          {CHART_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              className={mode === m.id ? 'on' : ''}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <div className="sim-chart-legend">
        {seriesMeta.map((s) => (
          <span key={s.id}>
            <span className={`sim-swatch sim-swatch-${s.id}`} />
            {s.label}
          </span>
        ))}
      </div>
      <div style={{ position: 'relative' }}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${CW} ${CH}`}
          width="100%"
          role="img"
          aria-label={`Line chart of ${modeMeta.title.toLowerCase()} on ${corridor.name}, both directions${
            withBus ? ' and by MBT bus' : ''
          }. Click to jump to a time.`}
          style={{ display: 'block', cursor: 'crosshair', touchAction: 'pan-y' }}
          onPointerMove={(e) => setHover(toHour(e.clientX))}
          onPointerLeave={() => setHover(null)}
          onClick={(e) => onSeek(toHour(e.clientX))}
        >
          {yTicks.map((v) => (
            <g key={v}>
              <line x1={M.left} x2={CW - M.right} y1={y(v)} y2={y(v)} className="sim-grid" />
              <text x={M.left - 6} y={y(v) + 3} textAnchor="end" className="sim-axis">
                {tick(v)}
              </text>
            </g>
          ))}
          {[1, 6, 12, 18, 24].map((h) => (
            <text key={h} x={x(h)} y={CH - 6} textAnchor="middle" className="sim-axis">
              {String(h).padStart(2, '0')}:00
            </text>
          ))}

          {series.map((s) => (
            <path key={s.id} d={s.path} className={`sim-line sim-line-${s.id}`} />
          ))}

          {series.map((s, i) => (
            <text key={s.id} x={x(s.key.h)} y={labelY(s, i)} textAnchor="middle" className="sim-direct">
              {s.short}
            </text>
          ))}

          <line x1={x(t)} x2={x(t)} y1={M.top} y2={CH - M.bottom} className="sim-now" />

          {hv !== null && (
            <g>
              <line x1={x(hv)} x2={x(hv)} y1={M.top} y2={CH - M.bottom} className="sim-cross" />
              {hoverVals!.map((d) => (
                <circle key={d.id} cx={x(hv)} cy={y(d.v)} r={4} className={`sim-dot sim-dot-${d.id}`} />
              ))}
            </g>
          )}
        </svg>
        {hv !== null && (
          <div
            className="sim-tip"
            style={{ left: `${(x(hv) / CW) * 100}%`, transform: `translateX(${hv > 16 ? '-105%' : '5%'})` }}
          >
            <div className="sim-tip-time">
              {corridor.name} · {formatClock(hv)}
            </div>
            {hoverVals!.map((d) => (
              <div key={d.id} className="sim-tip-row">
                <span className={`sim-swatch sim-swatch-${d.id}`} />
                {d.label}
                <b>{fmt(d.v)}</b>
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="sim-chart-foot">
        ≈ {formatCount(dailyVehicles(id, day))} vehicles pass a typical point on {corridor.name} per{' '}
        {day === 'weekday' ? 'weekday' : 'weekend day'}, both directions.
        {reportedDailyVehicles(id) !== undefined && day === 'weekday' && (
          <>
            {' '}
            MMDA reports ≈ {formatCount(reportedDailyVehicles(id)!)} vehicles using it daily, which fits an
            average trip of ≈ {Math.round(dailyVehicleKm(id, day) / reportedDailyVehicles(id)!)} km on it.
          </>
        )}
      </p>

      <details className="sim-table">
        <summary>Show {corridor.name} as table</summary>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              {DIRECTION_IDS.map((d) => (
                <th key={d} colSpan={3}>
                  {corridor.dirs[d].short}
                </th>
              ))}
              {hasBusLane(id) && <th rowSpan={2}>Bus trip</th>}
            </tr>
            <tr>
              <th />
              {DIRECTION_IDS.map((d) => (
                <FragmentCols key={d} />
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 24 }, (_, i) => i + 1).map((h) => (
              <tr key={h}>
                <td>{formatClock(h)}</td>
                {DIRECTION_IDS.map((d) => (
                  <TableCells key={d} id={id} day={day} dir={d} h={h} />
                ))}
                {hasBusLane(id) && <td>{formatMinutes(busMinutes(id, day, h))}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

function FragmentCols() {
  return (
    <>
      <th>km/h</th>
      <th>Trip</th>
      <th>Vehicles</th>
    </>
  );
}

function TableCells({ id, day, dir, h }: { id: CorridorId; day: DayType; dir: (typeof DIRECTION_IDS)[number]; h: number }) {
  return (
    <>
      <td>{Math.round(corridorSpeed(id, day, dir, h))}</td>
      <td>{formatMinutes(travelMinutes(id, day, dir, h))}</td>
      <td>{formatCount(vehiclesOnRoad(id, day, dir, h))}</td>
    </>
  );
}

const SIM_CSS = `
.sim-root {
  --sim-fwd: #1E5FA8;
  --sim-rev: #C2410C;
  display: flex;
  flex-direction: column;
  height: calc(100dvh - var(--nav-h));
  margin-top: var(--nav-h);
  background: var(--bg);
  color: var(--ink);
}
[data-theme="dark"] .sim-root { --sim-fwd: #5B9BE6; --sim-rev: #E57A3A; }
.sim-map { position: relative; flex: 1 1 auto; min-height: 42vh; }
.sim-map-clock {
  font-family: var(--font-serif); font-size: 34px; line-height: 1;
  padding: 8px 12px; border-radius: 6px;
  background: var(--bg); color: var(--ink); border: 1px solid var(--border);
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
  font-variant-numeric: tabular-nums; pointer-events: none;
}
.sim-panel {
  flex: 0 0 auto; max-height: 58vh; overflow-y: auto;
  border-top: 1px solid var(--border); padding: 14px 16px 20px; background: var(--bg);
  /* Still scrolls (wheel, touch, keyboard) — just without a visible scrollbar. */
  scrollbar-width: none; -ms-overflow-style: none;
}
.sim-panel::-webkit-scrollbar { display: none; }
.sim-panel[hidden] { display: none; }
.sim-hide-btn {
  margin-left: auto; flex-shrink: 0; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;
  border: 1px solid var(--border); border-radius: 50%; background: var(--white); color: var(--ink2); cursor: pointer;
}
.sim-hide-btn:hover { color: var(--ink); }
/* On phones the panel sits under the map, so "hide" points down. */
.sim-hide-btn svg { transform: rotate(90deg); }
.sim-map-dock {
  position: absolute; top: 12px; left: 12px; z-index: 2; display: flex; align-items: center; gap: 8px;
  padding: 6px; border-radius: 999px; background: var(--bg); border: 1px solid var(--border); box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}
.sim-play-sm { width: 32px; height: 32px; }
.sim-dock-btn {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px 6px 8px; border: none; background: none;
  font: inherit; font-size: 12px; font-weight: 600; color: var(--ink); cursor: pointer;
}
@media (min-width: 900px) {
  .sim-root { flex-direction: row; }
  .sim-panel { width: 380px; max-height: none; border-top: none; border-left: 1px solid var(--border); padding: 20px; }
  .sim-hide-btn svg { transform: none; }
  .sim-map-dock { top: 16px; left: 16px; }
  .sim-map-clock { font-size: 48px; }
  .sim-map-hud { top: 16px; right: 16px; }
  .sim-map-count b { font-size: 30px; }
}
.sim-head { display: flex; align-items: center; gap: 10px; }
.sim-title { margin: 0; font-size: 11px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: var(--ink2); }
.sim-badge {
  font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; padding: 2px 7px; border-radius: 3px;
  background: var(--tag-misc-bg); color: var(--tag-misc-color); border: 1px solid var(--border);
}
.sim-sub { margin: 6px 0 14px; font-size: 13px; line-height: 1.45; color: var(--ink2); }
.sim-clock-row { display: flex; align-items: center; gap: 12px; }
.sim-play {
  width: 40px; height: 40px; border-radius: 50%; border: none; cursor: pointer; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: var(--ink); color: var(--bg);
}
.sim-clock { font-family: var(--font-serif); font-size: 30px; font-variant-numeric: tabular-nums; line-height: 1; }
.sim-seg { margin-left: auto; display: flex; border: 1px solid var(--border); border-radius: 4px; overflow: hidden; }
.sim-seg button {
  font-size: 11px; padding: 6px 10px; border: none; background: transparent; color: var(--ink2); cursor: pointer;
}
.sim-seg button.on { background: var(--ink); color: var(--bg); }
.sim-slider { width: 100%; margin: 16px 0 2px; accent-color: var(--ink); }
.sim-rate-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 12px; }
.sim-rate-label { font-size: 11px; color: var(--ink2); }
.sim-rate-row .sim-seg { margin-left: 0; }
.sim-rate-row .sim-seg button { font-variant-numeric: tabular-nums; min-width: 42px; }
.sim-ticks { display: flex; justify-content: space-between; font-size: 10px; color: var(--ink3); font-variant-numeric: tabular-nums; }
.sim-swatch { display: inline-block; width: 12px; height: 3px; border-radius: 2px; vertical-align: middle; }
.sim-swatch-fwd { background: var(--sim-fwd); }
.sim-swatch-rev { background: var(--sim-rev); }
.sim-legend { margin-bottom: 22px; }
.sim-legend-title, .sim-chart-title { font-size: 11px; color: var(--ink2); margin-bottom: 6px; font-weight: 600; }
.sim-legend-bar { height: 8px; border-radius: 4px; }
.sim-chart { margin: 0; }
.sim-chart-legend { display: flex; gap: 14px; font-size: 11px; color: var(--ink2); margin-bottom: 4px; }
.sim-chart-legend > span { display: flex; align-items: center; gap: 6px; }
.sim-grid { stroke: var(--border); stroke-width: 1; }
.sim-axis { font-size: 9px; fill: var(--ink3); font-variant-numeric: tabular-nums; }
.sim-direct { font-size: 9px; font-weight: 600; fill: var(--ink2); }
.sim-line { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.sim-line-fwd { stroke: var(--sim-fwd); }
.sim-line-rev { stroke: var(--sim-rev); }
.sim-now { stroke: var(--ink); stroke-width: 1.5; }
.sim-cross { stroke: var(--ink3); stroke-width: 1; stroke-dasharray: 3 3; }
.sim-dot { stroke: var(--white); stroke-width: 2; }
.sim-dot-fwd { fill: var(--sim-fwd); }
.sim-dot-rev { fill: var(--sim-rev); }
.sim-tip {
  position: absolute; top: 4px; pointer-events: none; white-space: nowrap;
  background: var(--white); border: 1px solid var(--border); border-radius: 5px;
  padding: 6px 8px; font-size: 11px; color: var(--ink2); box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}
.sim-tip-time { font-weight: 600; color: var(--ink); margin-bottom: 2px; font-variant-numeric: tabular-nums; }
.sim-tip-row { display: flex; align-items: center; gap: 6px; }
.sim-tip-row b { margin-left: auto; padding-left: 10px; color: var(--ink); font-variant-numeric: tabular-nums; }
.sim-table { margin-top: 8px; font-size: 11px; color: var(--ink2); }
.sim-table summary { cursor: pointer; color: var(--ink3); }
.sim-table table { width: 100%; border-collapse: collapse; margin-top: 6px; font-variant-numeric: tabular-nums; }
.sim-table th, .sim-table td { text-align: right; padding: 3px 4px; border-bottom: 1px solid var(--border); }
.sim-table th:first-child, .sim-table td:first-child { text-align: left; }
.sim-note { margin: 16px 0 0; font-size: 11px; line-height: 1.5; color: var(--ink3); }
.sim-note strong { color: var(--ink2); }
.sim-node-label {
  font-size: 11px; font-weight: 600; color: #1A1917; white-space: nowrap; pointer-events: none;
  text-shadow: 0 0 3px #fff, 0 0 3px #fff, 0 0 3px #fff;
}
[data-theme="dark"] .sim-node-label { color: #F0EDE8; text-shadow: 0 0 3px #000, 0 0 3px #000, 0 0 3px #000; }
.sim-popup { font-size: 12px; color: #1A1917; line-height: 1.4; }
.sim-trips { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 12px; }
.sim-trips caption { text-align: left; font-size: 11px; font-weight: 600; color: var(--ink2); margin-bottom: 6px; font-variant-numeric: tabular-nums; }
.sim-trips thead th { font-size: 10.5px; font-weight: 400; color: var(--ink3); text-align: right; padding: 0 0 4px; white-space: nowrap; }
.sim-trips thead th:first-child { text-align: left; }
.sim-trips thead .sim-swatch { margin-right: 5px; }
.sim-trips tbody th, .sim-trips td { border-top: 1px solid var(--border); padding: 7px 0; vertical-align: top; }
.sim-trips tbody th { text-align: left; font-weight: 400; }
.sim-trips td { text-align: right; padding-left: 8px; }
.sim-trips tr.off { opacity: 0.45; }
.sim-check { display: flex; align-items: center; gap: 6px; }
.sim-check input { accent-color: var(--ink); margin: 0; }
.sim-road-btn { background: none; border: none; padding: 0; font: inherit; font-weight: 600; color: var(--ink); cursor: pointer; text-decoration: underline; text-decoration-color: var(--border); text-underline-offset: 3px; }
.sim-road-btn:hover { text-decoration-color: var(--ink3); }
.sim-trip-time { font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.sim-trip-note { font-size: 10.5px; color: var(--ink3); margin-top: 1px; font-variant-numeric: tabular-nums; }
.sim-legend-words { display: flex; justify-content: space-between; font-size: 10px; color: var(--ink2); margin-top: 4px; }
.sim-map.far .sim-node-label, .sim-map.farther .sim-road-tag { display: none; }
.sim-road-tag {
  font-size: 10px; font-weight: 700; letter-spacing: 0.06em; padding: 2px 6px; border-radius: 3px;
  background: #1A1917; color: #F5F3EE; pointer-events: none; white-space: nowrap;
}
[data-theme="dark"] .sim-road-tag { background: #F0EDE8; color: #1A1917; }
.sim-map-hud { position: absolute; top: 12px; right: 12px; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; pointer-events: none; }
.sim-map-count {
  background: var(--bg); color: var(--ink); border: 1px solid var(--border); border-radius: 6px;
  padding: 6px 12px 7px; text-align: right; box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}
.sim-map-count b { display: block; font-family: var(--font-serif); font-weight: 400; font-size: 22px; line-height: 1.1; font-variant-numeric: tabular-nums; }
.sim-map-count span { font-size: 11px; color: var(--ink2); }
.sim-trips td .sim-trip-note { white-space: nowrap; }
.sim-map-modelled {
  display: block; margin-top: 6px; font-family: var(--font-sans); font-size: 9.5px; font-weight: 600;
  letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink2); text-align: center;
}
.sim-map-people { display: block; max-width: 190px; margin-top: 3px; font-size: 10.5px; line-height: 1.35; color: var(--ink2); }
.sim-trip-bus { margin-top: 5px; padding-top: 4px; border-top: 1px dashed var(--border); }
.sim-trip-bus-time { display: inline-flex; align-items: center; gap: 3px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.sim-people { margin: 0 0 18px; padding: 12px; border: 1px solid var(--border); border-radius: 6px; background: var(--white); }
.sim-people-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.sim-people-num { font-family: var(--font-serif); font-size: 20px; line-height: 1.15; font-variant-numeric: tabular-nums; }
.sim-bars { display: flex; flex-direction: column; gap: 8px; }
.sim-bar-label { display: flex; justify-content: space-between; gap: 8px; font-size: 11px; color: var(--ink2); margin-bottom: 3px; }
.sim-bar-label b { color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
.sim-bar-track { height: 10px; border-radius: 4px; background: var(--bg2); overflow: hidden; }
.sim-bar-track { position: relative; }
.sim-bar { position: absolute; left: 0; top: 0; height: 100%; border-radius: 0 4px 4px 0; background: var(--ink3); }
.sim-bar-bus { background: var(--ink); }
.sim-bar-rail { background: #5B21B6; }
.sim-bar-rail-max { background: repeating-linear-gradient(135deg, rgba(91,33,182,0.35) 0 3px, rgba(91,33,182,0.12) 3px 6px); }
[data-theme="dark"] .sim-bar-rail { background: #B69CFF; }
[data-theme="dark"] .sim-bar-rail-max { background: repeating-linear-gradient(135deg, rgba(182,156,255,0.4) 0 3px, rgba(182,156,255,0.15) 3px 6px); }
.sim-people-lead { margin: 10px 0 0; font-size: 12.5px; line-height: 1.4; color: var(--ink); }
.sim-people-foot { margin: 8px 0 0; line-height: 1.4; white-space: normal; }
.sim-bus-toggle { margin: -8px 0 20px; font-size: 12px; color: var(--ink); align-items: flex-start; }
.sim-bus-toggle input { margin-top: 2px; }
.sim-bus-swatch {
  flex-shrink: 0; width: 22px; height: 6px; margin-top: 5px; border-radius: 3px;
  background: repeating-linear-gradient(90deg, var(--ink) 0 5px, var(--bg) 5px 7px); box-shadow: inset 0 0 0 1px var(--ink);
}
.sim-line-bus { stroke: var(--ink2); stroke-dasharray: 5 3; }
.sim-swatch-bus { background: repeating-linear-gradient(90deg, var(--ink2) 0 4px, transparent 4px 6px); }
.sim-dot-bus { fill: var(--ink2); }
.sim-trip-veh { font-size: 11.5px; font-weight: 600; color: var(--ink); margin-top: 2px; font-variant-numeric: tabular-nums; }
.sim-trips tbody .sim-group-row th { border-top: 1px solid var(--border); padding: 0; }
.sim-trips tbody:first-of-type .sim-group-row th { border-top: none; }
.sim-group-head { display: flex; align-items: center; gap: 8px; }
.sim-group-head input { accent-color: var(--ink); margin: 0; flex-shrink: 0; }
.sim-group-toggle {
  flex: 1; display: flex; align-items: center; gap: 8px; min-width: 0;
  padding: 11px 0; background: none; border: none; cursor: pointer; text-align: left; font: inherit; color: inherit;
}
.sim-group-name { font-size: 10.5px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink2); white-space: nowrap; }
.sim-group-summary { margin-left: auto; font-size: 10.5px; color: var(--ink3); font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sim-group-chevron { flex-shrink: 0; color: var(--ink3); transition: transform 0.15s; }
.sim-group-row.open .sim-group-chevron { transform: rotate(180deg); }
.sim-group-toggle:hover .sim-group-name { color: var(--ink); }
.sim-line-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.sim-rail-swatch { flex-shrink: 0; width: 22px; height: 4px; margin-top: 6px; border-radius: 2px; background: #5B21B6; }
[data-theme="dark"] .sim-rail-swatch { background: #B69CFF; }
.sim-rail-tag {
  font-size: 10px; font-weight: 700; letter-spacing: 0.04em; padding: 2px 6px; border-radius: 3px;
  background: #5B21B6; color: #FFFFFF; pointer-events: none; white-space: nowrap;
}
.sim-rail-tag.building { background: var(--bg); color: #5B21B6; box-shadow: inset 0 0 0 1px #5B21B6; }
[data-theme="dark"] .sim-rail-tag { background: #B69CFF; color: #1A1917; }
[data-theme="dark"] .sim-rail-tag.building { background: var(--bg); color: #B69CFF; box-shadow: inset 0 0 0 1px #B69CFF; }
.sim-map.farther .sim-rail-tag, .sim-map.hide-rail .sim-rail-tag { display: none; }
.sim-share {
  display: inline-flex; align-items: center; gap: 6px; margin: 2px 0 14px; padding: 6px 12px 6px 9px;
  border: 1px solid var(--border); border-radius: 999px; background: var(--white); color: var(--ink);
  font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; max-width: 100%;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.sim-share:hover { border-color: var(--ink3); }
.sim-road-tag-swatch { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 5px; vertical-align: 0; box-shadow: 0 0 0 1px rgba(255,255,255,0.7); }
.sim-chart-controls { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
.sim-select { flex: 1 1 140px; min-width: 0; max-width: 100%; text-overflow: ellipsis; font: inherit; font-size: 12px; padding: 5px 8px; border: 1px solid var(--border); border-radius: 4px; background: var(--white); color: var(--ink); }
.sim-chart-foot { margin: 6px 0 0; font-size: 11px; color: var(--ink2); }
.sim-table th[colspan] { text-align: center; }
${ALL_IDS.map((id) => `.sim-map.hide-${id} .sim-c-${id}`).join(', ')} { display: none; }
`;
