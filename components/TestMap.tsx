'use client';

import { useEffect, useRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TbBusFilled } from 'react-icons/tb';
import { MdDirectionsBusFilled } from 'react-icons/md';
import {
  Map,
  Marker,
  Popup,
  NavigationControl,
  LngLatBounds,
  setWorkerUrl,
  type LngLat,
  type ExpressionSpecification,
  type FilterSpecification,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { LINES } from '@/data/lines';
import { MAIN_ROUTES, SUB_ROUTES, RAIL_ROUTES } from '@/data/routes';
import { RAIL_LINES } from '@/data/rail-lines';
import { HEAT_POINTS, CATEGORY_COLORS } from '@/data/heatpoints';
import { GATEWAYS } from '@/data/gateways';
import { DISTRICTS, lineIntersectsRing } from '@/data/districts';
import { TRANSFERS, resolveTransferRef, sortTransferRefs } from '@/data/transfers';

// Routes that don't pass through the selected district recede to this neutral grey
// instead of disappearing — keeps the network's overall shape legible while the
// district's own coverage stands out in color.
const OUTSIDE_COLOR = '#C7C4BD';
const OUTSIDE_OPACITY = 0.35;
const NO_DISTRICT_FILTER: FilterSpecification = ['==', ['get', 'id'], '__none__'];

// Walking-distance coverage bands around the proposed network (main + feeder + tertiary
// lines) — 400m (~5 min walk) is the standard bus/BRT stop catchment, 800m the extended
// rapid-transit-style catchment. Green reads as "served"; darker where bands overlap.
const COVERAGE_COLOR = '#1E8E5A';
// Existing rail's own coverage wash — amber, distinct from the MBT green and from every
// individual rail/BRT line color already in use, so "already served by rail today" reads
// as its own category rather than blending into the proposed network's coverage.
const RAIL_COVERAGE_COLOR = '#C98A2B';

// A line drawn with round caps/joins is exactly the Minkowski buffer of its path at
// radius = width/2 — so a meter-accurate `line-width` doubles as a real distance buffer,
// no polygon-buffering math needed. Width in screen pixels for a real-world distance
// scales as metersPerPixel(zoom) = 156543.03392 * cos(latitude) / 2^zoom (Web Mercator),
// so pixels-for-meters = meters * 2^zoom / metersPerPixel(0). Metro Manila's latitude
// range (14.3–14.8°) is narrow enough that one reference latitude holds for the whole map.
const COVERAGE_REF_LAT = 14.6;
const metersPerPixelAtZoom0 = 156543.03392 * Math.cos((COVERAGE_REF_LAT * Math.PI) / 180);
const pixelsForMeters = (meters: number, zoom: number) =>
  (meters / metersPerPixelAtZoom0) * Math.pow(2, zoom);
const meterWidthExpression = (meters: number): ExpressionSpecification => [
  'interpolate',
  ['exponential', 2],
  ['zoom'],
  0,
  pixelsForMeters(meters, 0),
  22,
  pixelsForMeters(meters, 22),
];

// Chaikin corner-cutting: replaces each interior vertex with two points pulled in
// along its edges, iteratively rounding sharp kinks into gentle curves. Used only for
// MMSP — unlike LRT/MRT's straight anchor-to-anchor segments (those are elevated/at-grade
// and can bend sharply at a pylon), a bored subway tunnel physically can't turn on a dime,
// so its station-to-station polyline reads more truthfully with softened corners.
// Endpoints are preserved so the line still terminates exactly at the first/last station.
function chaikinSmooth(points: [number, number][], iterations = 2): [number, number][] {
  let result = points;
  for (let iter = 0; iter < iterations; iter++) {
    if (result.length < 3) break;
    const next: [number, number][] = [result[0]];
    for (let i = 0; i < result.length - 1; i++) {
      const [x0, y0] = result[i];
      const [x1, y1] = result[i + 1];
      next.push([0.75 * x0 + 0.25 * x1, 0.75 * y0 + 0.25 * y1]);
      next.push([0.25 * x0 + 0.75 * x1, 0.25 * y0 + 0.75 * y1]);
    }
    next.push(result[result.length - 1]);
    result = next;
  }
  return result;
}

// MapLibre derives its worker script URL from import.meta.url at runtime, which
// resolves to a bundler-hashed chunk path that doesn't exist under Turbopack —
// the worker dies immediately after creation and vector tiles never load.
// Pointing at a stable static copy (kept in sync via the postinstall script) fixes it.
setWorkerUrl('/maplibre-gl-worker.mjs');

// CARTO Positron, no-labels variant — free, no API key, attribution required.
const STYLE_URL = 'https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json';

// Metro Manila
const CENTER: [number, number] = [120.9842, 14.5995];
const ZOOM = 10.5;

// Public visitors can't zoom in past this — caps how much street-level detail/accuracy
// the map exposes.
const MAX_ZOOM = 13.5;

// Transfers always show for real visitors — hiding it behind a checkbox is dev-only
// convenience for decluttering the map while working on something else.
const IS_DEV = process.env.NODE_ENV !== 'production';

interface LayerMeta {
  label: string;
  baseWidth: number;
  badgeNumber?: string;
  badgeColor?: string;
  busIcon?: string;
  color: string; // original line-color, restored when the route is inside/no district is selected
  opacity: number; // original line-opacity, likewise
  coords: [number, number][]; // [lon, lat] — tested against the district ring for the grey-out
}

// Front-facing bus (Material) reads as the BRT trunk vehicle; side-profile bus (Tabler)
// reads as feeder routes — precomputed once, not per hover event.
const BRT_BUS_ICON = renderToStaticMarkup(<MdDirectionsBusFilled size={14} color="#fff" />);
const FEEDER_BUS_ICON = renderToStaticMarkup(<TbBusFilled size={14} color="#fff" />);

// No icon set (Tabler, Material, Font Awesome, Phosphor, Game Icons) has an actual jeepney —
// hand-drawn to match the plan of jeepneys serving tertiary routes: flat nose, roof canopy
// overhanging the windshield, angled rear window, chunky wheels — the features that read as
// "jeepney" rather than a generic van at small size.
const JEEPNEY_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5h13l3 4h2v4h-2"/><path d="M3 8.5v6.5a1 1 0 0 0 1 1h1"/><path d="M3 8.5 4.5 5h10.5"/><path d="M9 15h4"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="16" cy="17.5" r="1.6"/></svg>`;

// Nested-circle "bullseye" swatch used by both coverage legend rows — darkest inner
// circle for 400m, mid ring for 800m, faintest outer ring for 1km, in the layer's color.
function CoverageIcon({ color }: { color: string }) {
  return (
    <span style={{ position: 'relative', width: 16, height: 16, flexShrink: 0 }}>
      <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: color, opacity: 0.15 }} />
      <span style={{ position: 'absolute', inset: 3, borderRadius: '50%', background: color, opacity: 0.3 }} />
      <span style={{ position: 'absolute', inset: 6, borderRadius: '50%', background: color, opacity: 0.7 }} />
    </span>
  );
}

function CoverageDistanceLegend({ color }: { color: string }) {
  return (
    <div style={{ display: 'flex', gap: 12, margin: '2px 0 0 24px', fontSize: 10, color: 'var(--ink3)' }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, opacity: 0.6 }} />
        400m
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, opacity: 0.25 }} />
        800m
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, opacity: 0.12 }} />
        1km
      </span>
    </div>
  );
}

export default function TestMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const mainLayerIds = useRef<string[]>([]);
  const feederLayerIds = useRef<string[]>([]);
  const tertiaryLayerIds = useRef<string[]>([]);
  const railLayerIds = useRef<string[]>([]);
  const layerMeta = useRef<Record<string, LayerMeta>>({});
  const hoveredLayerId = useRef<string | null>(null);
  const popupRef = useRef<Popup | null>(null);
  const gatewayMarkersRef = useRef<Marker[]>([]);
  const transferMarkersRef = useRef<Marker[]>([]);
  const fullBoundsRef = useRef<LngLatBounds | null>(null);

  const [mapReady, setMapReady] = useState(false);
  const [activeDistrict, setActiveDistrict] = useState<string | null>(null);
  const [showMain, setShowMain] = useState(true);
  const [showFeeders, setShowFeeders] = useState(true);
  const [showTertiary, setShowTertiary] = useState(true);
  const [showRail, setShowRail] = useState(false);
  const [showGateways, setShowGateways] = useState(false);
  const [showTransfers, setShowTransfers] = useState(true);
  const [showCommercial, setShowCommercial] = useState(false);
  const [showResidential, setShowResidential] = useState(false);
  const [showUniversity, setShowUniversity] = useState(false);
  const [showCoverage, setShowCoverage] = useState(false);
  const [showRailCoverage, setShowRailCoverage] = useState(false);
  const [legendOpen, setLegendOpen] = useState(true);
  const [citationModal, setCitationModal] = useState<'residential' | 'rail' | null>(null);

  // The full checklist eats a lot of a phone screen over the map — start collapsed
  // on narrow viewports so the map is visible on load, still one tap away.
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) setLegendOpen(false);
  }, []);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new Map({
      container: containerRef.current,
      style: STYLE_URL,
      center: CENTER,
      zoom: ZOOM,
      maxZoom: MAX_ZOOM,
      attributionControl: { compact: true },
    });

    map.addControl(new NavigationControl({ showCompass: false }), 'bottom-right');
    mapRef.current = map;

    const popup = new Popup({ closeButton: false, closeOnClick: false, offset: 10 });
    popupRef.current = popup;

    map.on('load', () => {
      let bounds: LngLatBounds | null = null;
      const extend = (coords: [number, number][]) => {
        for (const c of coords) bounds = bounds ? bounds.extend(c) : new LngLatBounds(c, c);
      };
      // Every main + feeder + tertiary path, collected while those layers are built below —
      // becomes the single 'coverage' source's MultiLineString once both loops finish.
      const coverageLines: [number, number][][] = [];
      // Same idea, for existing rail (LRT/MRT/NSCR/MMSP) — kept as its own source/color so
      // "already served by rail" reads separately from "served by the proposed MBT network".
      const railCoverageLines: [number, number][][] = [];

      // Commercial/residential density — a soft background field, drawn first (bottom-most)
      // so every line layer stays legible on top of it. See /test-map/editor's Density mode.
      map.addSource('heat-points', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: HEAT_POINTS.map((p) => ({
            type: 'Feature',
            properties: { category: p.category, weight: p.weight },
            geometry: { type: 'Point', coordinates: [p.lon, p.lat] },
          })),
        },
      });
      const hexToRgb = (hex: string) => {
        const n = parseInt(hex.slice(1), 16);
        return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
      };
      const heatColor = (rgb: string): ExpressionSpecification => [
        'interpolate',
        ['linear'],
        ['heatmap-density'],
        0,
        'rgba(0,0,0,0)',
        0.2,
        `rgba(${rgb},0.25)`,
        0.4,
        `rgba(${rgb},0.45)`,
        0.6,
        `rgba(${rgb},0.65)`,
        0.8,
        `rgba(${rgb},0.85)`,
        1,
        `rgba(${rgb},1)`,
      ];
      map.addLayer({
        id: 'heat-commercial',
        type: 'heatmap',
        source: 'heat-points',
        filter: ['==', ['get', 'category'], 'commercial'],
        layout: { visibility: 'none' },
        paint: {
          'heatmap-weight': ['interpolate', ['linear'], ['get', 'weight'], 1, 0.3, 3, 1],
          'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 10, 1, 15, 3],
          'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 40, 15, 90],
          'heatmap-opacity': 0.75,
          'heatmap-color': heatColor(hexToRgb(CATEGORY_COLORS.commercial)),
        },
      });
      map.addLayer({
        id: 'heat-residential',
        type: 'heatmap',
        source: 'heat-points',
        filter: ['==', ['get', 'category'], 'residential'],
        layout: { visibility: 'none' },
        paint: {
          'heatmap-weight': ['interpolate', ['linear'], ['get', 'weight'], 1, 0.3, 3, 1],
          'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 10, 1, 15, 3],
          'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 40, 15, 90],
          'heatmap-opacity': 0.75,
          'heatmap-color': heatColor(hexToRgb(CATEGORY_COLORS.residential)),
        },
      });
      map.addLayer({
        id: 'heat-university',
        type: 'heatmap',
        source: 'heat-points',
        filter: ['==', ['get', 'category'], 'university'],
        layout: { visibility: 'none' },
        paint: {
          'heatmap-weight': ['interpolate', ['linear'], ['get', 'weight'], 1, 0.3, 3, 1],
          'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 10, 1, 15, 3],
          'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 40, 15, 90],
          'heatmap-opacity': 0.75,
          'heatmap-color': heatColor(hexToRgb(CATEGORY_COLORS.university)),
        },
      });
      for (const p of HEAT_POINTS) extend([[p.lon, p.lat]]);

      // District boundaries (data/districts.ts, real PSGC polygons) — hidden (filtered to
      // nothing) until a district is picked in the legend; goToDistrict() below flips the
      // filter to that district's id and greys out routes that don't reach it.
      map.addSource('districts', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: DISTRICTS.map((d) => ({
            type: 'Feature',
            properties: { id: d.id },
            geometry: { type: 'Polygon', coordinates: [d.ring] },
          })),
        },
      });
      map.addLayer({
        id: 'district-fill',
        type: 'fill',
        source: 'districts',
        filter: NO_DISTRICT_FILTER,
        paint: { 'fill-color': '#1A1917', 'fill-opacity': 0.05 },
      });
      map.addLayer({
        id: 'district-line',
        type: 'line',
        source: 'districts',
        filter: NO_DISTRICT_FILTER,
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#1A1917', 'line-width': 2, 'line-dasharray': [3, 2] },
      });

      // Existing rail (LRT/MRT/NSCR/MMSP) — real infrastructure, not part of the MBT proposal.
      // Drawn first (so the BRT proposal renders on top of it) with a dark casing under the
      // line's own color, so it reads as "existing" at a glance even where colors coincide.
      for (const route of RAIL_ROUTES) {
        const rail = RAIL_LINES.find((r) => r.id === route.railId);
        if (!rail) continue;
        const isSubway = rail.id === 'mmsp';
        let coordinates = route.gps.map(([lat, lon]) => [lon, lat] as [number, number]);
        if (isSubway) {
          // Drop the duplicate junction points straightSegment leaves at each anchor
          // (each station-to-station segment repeats its shared endpoint) before
          // smoothing — Chaikin on a zero-length edge just wastes an iteration on it.
          const deduped = coordinates.filter(
            (p, i) => i === 0 || p[0] !== coordinates[i - 1][0] || p[1] !== coordinates[i - 1][1]
          );
          coordinates = chaikinSmooth(deduped, 3);
        }
        const sourceId = `rail-${route.railId}`;
        const casingId = `${sourceId}-casing`;
        const railLineId = `${sourceId}-line`;
        // Uniformly thinner across every rail line now — the subway's understated
        // look reads better next to surface rail than the old chunky width=6 did.
        // Squared-off termini stay subway-only: a bored tunnel doesn't end in a
        // rounded cap the way a track does, but LRT/MRT/NSCR still run to a stop.
        const baseWidth = 4.5;
        const lineCap = isSubway ? 'butt' : 'round';

        map.addSource(sourceId, {
          type: 'geojson',
          data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates } },
        });
        // Every rail line now gets a shade of the same muted treatment — running
        // track is least muted (still reads as solid/real), not-yet-built track more
        // so, and the subway most of all, so the built/unbuilt distinction survives
        // as a gradient instead of a hard cutoff between "solid" and "faded."
        const casingOpacity = rail.built ? 0.85 : isSubway ? 0.28 : 0.45;
        const lineOpacity = rail.built ? 0.9 : isSubway ? 0.35 : 0.55;
        const dasharray: [number, number] = rail.built ? [3, 2] : isSubway ? [1, 4] : [2, 3];

        map.addLayer({
          id: casingId,
          type: 'line',
          source: sourceId,
          layout: { 'line-join': 'round', 'line-cap': lineCap },
          paint: { 'line-color': '#1A1917', 'line-width': baseWidth + 2.5, 'line-opacity': casingOpacity },
        });
        map.addLayer({
          id: railLineId,
          type: 'line',
          source: sourceId,
          layout: { 'line-join': 'round', 'line-cap': lineCap },
          paint: {
            'line-color': rail.color,
            'line-width': baseWidth,
            'line-dasharray': dasharray,
            'line-opacity': lineOpacity,
          },
        });

        railLayerIds.current.push(casingId, railLineId);
        // Badge shows the short code, with the same trailing "*" convention as
        // data/gateways.ts and the station tags in data/lines.ts for not-yet-built
        // infrastructure — explained once in the legend's "[*]" note instead of
        // spelling out "(not yet operational)" inline on every hover.
        const badgeNumber = rail.built ? rail.name : `${rail.name}*`;
        const label = rail.fullName;
        layerMeta.current[casingId] = {
          label,
          baseWidth: baseWidth + 2.5,
          badgeNumber,
          badgeColor: rail.color,
          color: '#1A1917',
          opacity: casingOpacity,
          coords: coordinates,
        };
        layerMeta.current[railLineId] = {
          label,
          baseWidth,
          badgeNumber,
          badgeColor: rail.color,
          color: rail.color,
          opacity: lineOpacity,
          coords: coordinates,
        };

        // "Existing Rail Coverage" is mostly track that's running *today*, but MRT-7 and
        // NSCR (coverageIncluded) are far enough into construction to count too — unlike
        // MMSP, which stays excluded as more speculative.
        if (rail.built || rail.coverageIncluded) railCoverageLines.push(coordinates);
        extend(coordinates);
      }

      for (const line of LINES) {
        const saved = MAIN_ROUTES[line.id];
        const gps = saved?.gps ?? line.gps; // road-snapped where plotted, else the old approximate path
        const coordinates = gps.map(([lat, lon]) => [lon, lat] as [number, number]);
        const sourceId = `l${line.id}-route`;
        const layerId = `${sourceId}-line`;
        const baseWidth = 4;

        map.addSource(sourceId, {
          type: 'geojson',
          data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates } },
        });
        map.addLayer({
          id: layerId,
          type: 'line',
          source: sourceId,
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': line.color, 'line-width': baseWidth },
        });
        mainLayerIds.current.push(layerId);
        layerMeta.current[layerId] = {
          label: `${line.name} · ${line.geo} Line System`,
          baseWidth,
          badgeNumber: String(line.id),
          badgeColor: line.color,
          busIcon: BRT_BUS_ICON,
          color: line.color,
          opacity: 1,
          coords: coordinates,
        };

        coverageLines.push(coordinates);
        extend(coordinates);
      }

      // Feeder + tertiary routes — thinner, dimmer, so the main lines stay legible underneath.
      for (const route of SUB_ROUTES) {
        const line = LINES.find((l) => l.id === route.lineId);
        if (!line) continue;
        const coordinates = route.gps.map(([lat, lon]) => [lon, lat] as [number, number]);
        const sourceId = `sub-${route.lineId}-${route.routeCode}`;
        const layerId = `${sourceId}-line`;
        const baseWidth = route.tertiary ? 1.5 : 2;

        map.addSource(sourceId, {
          type: 'geojson',
          data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates } },
        });
        map.addLayer({
          id: layerId,
          type: 'line',
          source: sourceId,
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: route.tertiary
            ? {
                'line-color': line.color,
                'line-width': baseWidth,
                'line-opacity': 0.55,
                'line-dasharray': [2, 1.5],
              }
            : {
                'line-color': line.color,
                'line-width': baseWidth,
                'line-opacity': 0.85,
              },
        });

        if (route.tertiary) tertiaryLayerIds.current.push(layerId);
        else feederLayerIds.current.push(layerId);

        const label = `${route.routeName ?? `Route ${route.routeCode}`} · ${route.tertiary ? 'Tertiary' : 'Feeder'}`;
        layerMeta.current[layerId] = {
          label,
          baseWidth,
          badgeNumber: route.routeCode ?? undefined,
          badgeColor: line.color,
          busIcon: route.tertiary ? JEEPNEY_ICON : FEEDER_BUS_ICON,
          color: line.color,
          opacity: route.tertiary ? 0.55 : 0.85,
          coords: coordinates,
        };

        coverageLines.push(coordinates);
        extend(coordinates);
      }

      // Walking-distance coverage bands — a real Minkowski buffer of every main/feeder/
      // tertiary path (see meterWidthExpression above), inserted below the district
      // boundary so routes and district lines stay crisp on top of the green wash.
      map.addSource('coverage', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: coverageLines } },
      });
      map.addLayer(
        {
          id: 'coverage-1000',
          type: 'line',
          source: 'coverage',
          layout: { 'line-cap': 'round', 'line-join': 'round', visibility: 'none' },
          paint: { 'line-color': COVERAGE_COLOR, 'line-opacity': 0.08, 'line-width': meterWidthExpression(1000) },
        },
        'district-fill'
      );
      map.addLayer(
        {
          id: 'coverage-800',
          type: 'line',
          source: 'coverage',
          layout: { 'line-cap': 'round', 'line-join': 'round', visibility: 'none' },
          paint: { 'line-color': COVERAGE_COLOR, 'line-opacity': 0.12, 'line-width': meterWidthExpression(800) },
        },
        'district-fill'
      );
      map.addLayer(
        {
          id: 'coverage-400',
          type: 'line',
          source: 'coverage',
          layout: { 'line-cap': 'round', 'line-join': 'round', visibility: 'none' },
          paint: { 'line-color': COVERAGE_COLOR, 'line-opacity': 0.28, 'line-width': meterWidthExpression(400) },
        },
        'district-fill'
      );

      // Same bands, for existing rail — amber instead of green, own on/off toggle, so
      // "already served by rail" and "served by the proposed system" can be compared.
      map.addSource('rail-coverage', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: railCoverageLines } },
      });
      map.addLayer(
        {
          id: 'rail-coverage-1000',
          type: 'line',
          source: 'rail-coverage',
          layout: { 'line-cap': 'round', 'line-join': 'round', visibility: 'none' },
          paint: { 'line-color': RAIL_COVERAGE_COLOR, 'line-opacity': 0.08, 'line-width': meterWidthExpression(1000) },
        },
        'district-fill'
      );
      map.addLayer(
        {
          id: 'rail-coverage-800',
          type: 'line',
          source: 'rail-coverage',
          layout: { 'line-cap': 'round', 'line-join': 'round', visibility: 'none' },
          paint: { 'line-color': RAIL_COVERAGE_COLOR, 'line-opacity': 0.12, 'line-width': meterWidthExpression(800) },
        },
        'district-fill'
      );
      map.addLayer(
        {
          id: 'rail-coverage-400',
          type: 'line',
          source: 'rail-coverage',
          layout: { 'line-cap': 'round', 'line-join': 'round', visibility: 'none' },
          paint: { 'line-color': RAIL_COVERAGE_COLOR, 'line-opacity': 0.28, 'line-width': meterWidthExpression(400) },
        },
        'district-fill'
      );

      if (bounds) {
        map.fitBounds(bounds, { padding: 60, duration: 0 });
        fullBoundsRef.current = bounds;
      }

      // Hover/tap interactivity — highlight the line under the cursor and show its name.
      const allLayerIds = [
        ...mainLayerIds.current,
        ...feederLayerIds.current,
        ...tertiaryLayerIds.current,
        ...railLayerIds.current,
      ];

      const resetWidth = (layerId: string) => {
        const meta = layerMeta.current[layerId];
        if (meta) map.setPaintProperty(layerId, 'line-width', meta.baseWidth);
      };

      const showInfo = (layerId: string, lngLat: LngLat) => {
        if (hoveredLayerId.current && hoveredLayerId.current !== layerId) {
          resetWidth(hoveredLayerId.current);
        }
        hoveredLayerId.current = layerId;
        const meta = layerMeta.current[layerId];
        if (meta) {
          map.setPaintProperty(layerId, 'line-width', meta.baseWidth + 2);
          // Rail gets a colored swatch + its short code + full name, no white-on-color
          // text — a colored pill with white text reads fine for a 1-3 char BRT route
          // number, but felt off for rail, so this is just a plain dot in the line's
          // color, with the code/name both in the card's normal ink color.
          if (layerId.startsWith('rail-') && meta.badgeNumber) {
            popup
              .setLngLat(lngLat)
              .setHTML(
                `<div style="display:flex;align-items:center;gap:8px;font-family:'DM Sans',sans-serif;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:6px 10px;box-shadow:0 2px 8px rgba(0,0,0,0.15);white-space:nowrap;">
                  <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${meta.badgeColor};flex-shrink:0;"></span>
                  <span style="font-size:11px;font-weight:700;color:var(--ink);">${meta.badgeNumber}</span>
                  <span style="font-size:11px;color:var(--ink2);">${meta.label}</span>
                </div>`
              )
              .addTo(map);
            popup.addClassName('transfer-popup');
            popup.removeClassName('badge-popup');
          } else if (meta.badgeNumber) {
            popup
              .setLngLat(lngLat)
              .setHTML(
                `<span style="display:inline-flex;align-items:center;gap:4px;justify-content:center;box-sizing:border-box;min-width:24px;height:24px;padding:0 8px 0 6px;border-radius:12px;background:${meta.badgeColor};color:#fff;font-family:'DM Sans',sans-serif;font-size:11px;font-weight:700;line-height:1;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,0.35);">${meta.busIcon ?? ''}<span>${meta.badgeNumber}</span></span>`
              )
              .addTo(map);
            popup.addClassName('badge-popup');
            popup.removeClassName('transfer-popup');
          } else {
            popup
              .setLngLat(lngLat)
              .setHTML(
                `<span style="font-family:'DM Sans',sans-serif;font-size:12px;font-weight:600;color:var(--ink);">${meta.label}</span>`
              )
              .addTo(map);
            popup.removeClassName('badge-popup');
            popup.removeClassName('transfer-popup');
          }
        }
        map.getCanvas().style.cursor = 'pointer';
      };

      const clearInfo = () => {
        if (hoveredLayerId.current) {
          resetWidth(hoveredLayerId.current);
          hoveredLayerId.current = null;
        }
        popup.remove();
        map.getCanvas().style.cursor = '';
      };

      map.on('mousemove', allLayerIds, (e) => {
        if (e.features?.[0]) showInfo(e.features[0].layer.id, e.lngLat);
      });
      map.on('mouseleave', allLayerIds, clearInfo);
      map.on('click', allLayerIds, (e) => {
        if (e.features?.[0]) showInfo(e.features[0].layer.id, e.lngLat);
      });
      map.on('click', (e) => {
        const hit = map.queryRenderedFeatures(e.point, { layers: allLayerIds });
        if (hit.length === 0) clearInfo();
      });

      setMapReady(true);
    });

    return () => {
      popupRef.current?.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Draws the district's real boundary, greys out every route that never enters it,
  // and fits the viewport to it. id === null clears all of that back to the full network.
  const goToDistrict = (id: string | null) => {
    const map = mapRef.current;
    if (!map) return;
    setActiveDistrict(id);

    const district = id ? (DISTRICTS.find((d) => d.id === id) ?? null) : null;

    if (map.getLayer('district-fill') && map.getLayer('district-line')) {
      const filter: FilterSpecification = district ? ['==', ['get', 'id'], district.id] : NO_DISTRICT_FILTER;
      map.setFilter('district-fill', filter);
      map.setFilter('district-line', filter);
    }

    for (const [layerId, meta] of Object.entries(layerMeta.current)) {
      if (!map.getLayer(layerId)) continue;
      const inside = !district || lineIntersectsRing(meta.coords, district.ring);
      map.setPaintProperty(layerId, 'line-color', inside ? meta.color : OUTSIDE_COLOR);
      map.setPaintProperty(layerId, 'line-opacity', inside ? meta.opacity : OUTSIDE_OPACITY);
    }

    if (!district) {
      if (fullBoundsRef.current) map.fitBounds(fullBoundsRef.current, { padding: 60, duration: 800 });
      return;
    }
    map.fitBounds(district.bounds, { padding: 40, duration: 800 });
  };

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const vis = showMain ? 'visible' : 'none';
    for (const id of mainLayerIds.current) map.setLayoutProperty(id, 'visibility', vis);
  }, [showMain, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const vis = showFeeders ? 'visible' : 'none';
    for (const id of feederLayerIds.current) map.setLayoutProperty(id, 'visibility', vis);
  }, [showFeeders, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const vis = showTertiary ? 'visible' : 'none';
    for (const id of tertiaryLayerIds.current) map.setLayoutProperty(id, 'visibility', vis);
  }, [showTertiary, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const vis = showRail ? 'visible' : 'none';
    for (const id of railLayerIds.current) map.setLayoutProperty(id, 'visibility', vis);
  }, [showRail, mapReady]);

  // Gateway terminals are plain DOM markers (not a vector layer), plotted in
  // /test-map/editor's Gateways mode and stored in data/gateways.ts — so toggling
  // adds/removes them directly instead of flipping a layer's visibility property.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !showGateways) return;

    const markers = GATEWAYS.map((g) => {
      const el = document.createElement('div');
      el.style.position = 'relative';
      el.style.width = '0px';
      el.style.height = '0px';
      el.title = `${g.name}${g.built ? '' : ' (proposed)'}`;

      const s = 12;
      const diamond = document.createElement('div');
      diamond.style.position = 'absolute';
      diamond.style.left = `${-s / 2}px`;
      diamond.style.top = `${-s / 2}px`;
      diamond.style.width = `${s}px`;
      diamond.style.height = `${s}px`;
      diamond.style.transform = 'rotate(45deg)';
      diamond.style.background = '#fff';
      diamond.style.border = '2px solid #1A1917';
      diamond.style.boxShadow = '0 1px 4px rgba(0,0,0,0.45)';
      el.appendChild(diamond);

      const label = document.createElement('div');
      label.textContent = g.letter;
      label.style.position = 'absolute';
      label.style.left = '50%';
      label.style.top = `${-s - 15}px`;
      label.style.transform = 'translateX(-50%)';
      label.style.fontFamily = "'DM Sans', sans-serif";
      label.style.fontSize = '11px';
      label.style.fontWeight = '700';
      label.style.color = '#1A1917';
      label.style.whiteSpace = 'nowrap';
      label.style.pointerEvents = 'none';
      el.appendChild(label);

      return new Marker({ element: el }).setLngLat([g.lon, g.lat]).addTo(map);
    });
    gatewayMarkersRef.current = markers;

    return () => {
      markers.forEach((m) => m.remove());
      gatewayMarkersRef.current = [];
    };
  }, [showGateways, mapReady]);


  // Interchange points (data/transfers.ts, plotted in /test-map/editor's Transfer mode) —
  // each rendered as a cluster of overlapping colored badges, one per connecting route,
  // the same NYC-subway-style "combined icon" idea used for the reference image this
  // feature was built from.
  const transfersVisible = IS_DEV ? showTransfers : true;
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !transfersVisible) return;

    const markers = TRANSFERS.map((t) => {
      const el = document.createElement('div');
      el.style.display = 'flex';
      el.style.cursor = 'pointer';
      // Always show Main line first, then Secondary (feeder), Tertiary, then Railway —
      // regardless of the order routes were picked when the transfer was plotted.
      const sortedRefs = sortTransferRefs(t.refs);
      const names = sortedRefs.map((ref) => resolveTransferRef(ref)?.name ?? '?').join(' ↔ ');
      el.title = t.label ? `${t.label} — ${names}` : names;

      // The badge cluster stays bus/BRT-only — a rail code like "MMSP" doesn't fit a
      // 20px circle (it was rendering as clipped/wrapped text), and the rail line
      // itself is already visible on the map at that point, so nothing is lost by
      // not badging it here too. The hover card below still lists every ref, rail
      // included, since a text row has no size constraint.
      const badgeRefs = sortedRefs.filter((ref) => ref.kind !== 'rail');

      badgeRefs.forEach((ref, ri) => {
        const resolved = resolveTransferRef(ref);
        const dot = document.createElement('div');
        dot.style.width = '20px';
        dot.style.height = '20px';
        dot.style.borderRadius = '50%';
        dot.style.display = 'flex';
        dot.style.alignItems = 'center';
        dot.style.justifyContent = 'center';
        dot.style.background = resolved?.color ?? '#8A8884';
        dot.style.border = '2px solid #fff';
        dot.style.boxShadow = '0 1px 4px rgba(0,0,0,0.45)';
        dot.style.marginLeft = ri === 0 ? '0' : '-7px';
        dot.style.fontFamily = "'DM Sans', sans-serif";
        dot.style.fontSize = '9px';
        dot.style.fontWeight = '700';
        dot.style.color = '#fff';
        dot.textContent = resolved?.badge ?? '?';
        el.appendChild(dot);
      });

      const marker = new Marker({ element: el }).setLngLat([t.lon, t.lat]).addTo(map);

      // A richer hover card (route badge + full name per connecting route) alongside
      // the plain title tooltip — the title alone only showed on a slow native-tooltip
      // delay and truncated long route names.
      el.addEventListener('mouseenter', () => {
        const popup = popupRef.current;
        if (!popup) return;
        const rows = sortedRefs
          .map((ref) => {
            const resolved = resolveTransferRef(ref);
            return `<div style="display:flex;align-items:flex-start;gap:8px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:22px;height:20px;padding:0 5px;border-radius:10px;background:${resolved?.color ?? '#8A8884'};color:#fff;font-size:10px;font-weight:700;line-height:20px;flex-shrink:0;">${resolved?.badge ?? '?'}</span>
              <span style="font-size:11px;color:var(--ink2);line-height:1.4;min-width:0;">${resolved?.name ?? 'Unknown route'}</span>
            </div>`;
          })
          .join('');
        const header = t.label
          ? `<div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:4px;">${t.label}</div>`
          : '';
        popup
          .setLngLat([t.lon, t.lat])
          .setHTML(
            `<div style="display:flex;flex-direction:column;gap:6px;font-family:'DM Sans',sans-serif;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px 10px;box-shadow:0 2px 8px rgba(0,0,0,0.15);width:220px;box-sizing:border-box;">${header}${rows}</div>`
          )
          .addTo(map);
        popup.addClassName('transfer-popup');
        popup.removeClassName('badge-popup');
      });
      el.addEventListener('mouseleave', () => {
        popupRef.current?.remove();
      });
      // Transfer points sit exactly where two routes cross, so the mousemove that
      // reaches this marker would otherwise also bubble up to MapLibre's own
      // canvas-container listener and flip the popup back to the line's badge.
      // Stopping it here keeps the transfer card showing while hovering the marker.
      el.addEventListener('mousemove', (e) => e.stopPropagation());

      return marker;
    });
    transferMarkersRef.current = markers;

    return () => {
      markers.forEach((m) => m.remove());
      transferMarkersRef.current = [];
    };
  }, [transfersVisible, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.getLayer('heat-commercial')) return;
    map.setLayoutProperty('heat-commercial', 'visibility', showCommercial ? 'visible' : 'none');
  }, [showCommercial, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.getLayer('heat-residential')) return;
    map.setLayoutProperty('heat-residential', 'visibility', showResidential ? 'visible' : 'none');
  }, [showResidential, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.getLayer('heat-university')) return;
    map.setLayoutProperty('heat-university', 'visibility', showUniversity ? 'visible' : 'none');
  }, [showUniversity, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.getLayer('coverage-800')) return;
    const vis = showCoverage ? 'visible' : 'none';
    map.setLayoutProperty('coverage-1000', 'visibility', vis);
    map.setLayoutProperty('coverage-800', 'visibility', vis);
    map.setLayoutProperty('coverage-400', 'visibility', vis);
  }, [showCoverage, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.getLayer('rail-coverage-800')) return;
    const vis = showRailCoverage ? 'visible' : 'none';
    map.setLayoutProperty('rail-coverage-1000', 'visibility', vis);
    map.setLayoutProperty('rail-coverage-800', 'visibility', vis);
    map.setLayoutProperty('rail-coverage-400', 'visibility', vis);
  }, [showRailCoverage, mapReady]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <style>{`
        .badge-popup .maplibregl-popup-content { background: transparent; box-shadow: none; padding: 0; }
        .badge-popup .maplibregl-popup-tip { display: none; }
        .transfer-popup .maplibregl-popup-content { background: transparent; box-shadow: none; padding: 0; }
        .transfer-popup .maplibregl-popup-tip { display: none; }
      `}</style>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          maxWidth: 230,
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: legendOpen ? '10px 14px' : '8px 10px',
          fontSize: 12,
          color: 'var(--ink2)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: legendOpen ? 6 : 0,
        }}
      >
        <button
          onClick={() => setLegendOpen((v) => !v)}
          aria-expanded={legendOpen}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            background: 'none',
            border: 'none',
            padding: 0,
            margin: legendOpen ? '0 0 2px' : 0,
            font: 'inherit',
            fontWeight: 600,
            color: 'var(--ink)',
            cursor: 'pointer',
          }}
        >
          Legend
          <span style={{ color: 'var(--ink3)', fontSize: 11 }}>{legendOpen ? '− Hide' : '+ Show'}</span>
        </button>

        {legendOpen && (
          <>
        <select
          value={activeDistrict ?? ''}
          onChange={(e) => goToDistrict(e.target.value || null)}
          style={{
            font: 'inherit',
            fontSize: 11,
            fontWeight: 600,
            padding: '5px 8px',
            borderRadius: 4,
            cursor: 'pointer',
            border: '1px solid var(--border)',
            background: 'var(--bg)',
            color: 'var(--ink)',
            margin: '2px 0 4px',
          }}
        >
          <option value="">All Metro Manila</option>
          {DISTRICTS.map((d) => (
            <option key={d.id} value={d.id} title={d.sub}>
              {d.name}
            </option>
          ))}
        </select>
        <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input type="checkbox" checked={showMain} onChange={(e) => setShowMain(e.target.checked)} />
          Main lines
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input type="checkbox" checked={showFeeders} onChange={(e) => setShowFeeders(e.target.checked)} />
          Feeder routes
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input type="checkbox" checked={showTertiary} onChange={(e) => setShowTertiary(e.target.checked)} />
          Tertiary routes
        </label>
        <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', flex: 1 }}>
            <input type="checkbox" checked={showRail} onChange={(e) => setShowRail(e.target.checked)} />
            Rail Lines
          </label>
          <button
            onClick={() => setCitationModal('rail')}
            title="About the * marker"
            style={{
              fontSize: 9,
              color: 'var(--ink3)',
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              lineHeight: 1,
              textDecoration: 'underline',
            }}
          >
            [*]
          </button>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input type="checkbox" checked={showGateways} onChange={(e) => setShowGateways(e.target.checked)} />
          Gateways
        </label>
        {IS_DEV && (
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <input type="checkbox" checked={showTransfers} onChange={(e) => setShowTransfers(e.target.checked)} />
            Transfers
          </label>
        )}
        <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={showCommercial}
            onChange={(e) => setShowCommercial(e.target.checked)}
            style={{ accentColor: CATEGORY_COLORS.commercial }}
          />
          Commercial Density
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', flex: 1 }}>
            <input
              type="checkbox"
              checked={showResidential}
              onChange={(e) => setShowResidential(e.target.checked)}
              style={{ accentColor: CATEGORY_COLORS.residential }}
            />
            Residential Density
          </label>
          <button
            onClick={() => setCitationModal('residential')}
            title="Data source and coverage note"
            style={{
              fontSize: 9,
              color: 'var(--ink3)',
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              lineHeight: 1,
              textDecoration: 'underline',
            }}
          >
            [1]
          </button>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={showUniversity}
            onChange={(e) => setShowUniversity(e.target.checked)}
            style={{ accentColor: CATEGORY_COLORS.university }}
          />
          University Density
        </label>
        <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input type="checkbox" checked={showCoverage} onChange={(e) => setShowCoverage(e.target.checked)} />
          <CoverageIcon color={COVERAGE_COLOR} />
          MBT Walking Coverage
        </label>
        {showCoverage && <CoverageDistanceLegend color={COVERAGE_COLOR} />}
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={showRailCoverage}
            onChange={(e) => setShowRailCoverage(e.target.checked)}
          />
          <CoverageIcon color={RAIL_COVERAGE_COLOR} />
          Existing Rail Coverage
        </label>
        {showRailCoverage && <CoverageDistanceLegend color={RAIL_COVERAGE_COLOR} />}
          </>
        )}
      </div>

      {citationModal && (
        <div
          onClick={() => setCitationModal(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(26,25,23,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--bg)',
              borderRadius: 10,
              padding: '20px 22px',
              maxWidth: 380,
              width: 'calc(100% - 48px)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>
                {citationModal === 'rail' ? 'Rail Lines — About the *' : 'Residential Density — Data Note'}
              </div>
              <button
                onClick={() => setCitationModal(null)}
                aria-label="Close"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 16,
                  color: 'var(--ink3)',
                  lineHeight: 1,
                  padding: 0,
                  marginLeft: 12,
                }}
              >
                ×
              </button>
            </div>

            {citationModal === 'rail' ? (
              <div style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--ink)' }}>*</strong> marks MRT-7, NSCR, and MMSP (Metro
                Manila Subway) as not yet operational — under construction or still in planning, as of{' '}
                <strong style={{ color: 'var(--ink)' }}>September 2026</strong>, when this map was put
                together. LRT-1, LRT-2, and MRT-3 carry no asterisk because they&rsquo;re running today.
                Construction status can advance quickly, so treat this as a snapshot rather than a live feed —
                check official DOTr updates for the current status of any unmarked line.
              </div>
            ) : (
              <>
                <div style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.6, marginBottom: 12 }}>
                  <strong style={{ color: 'var(--ink)' }}>[1] Source:</strong>{' '}
                  Philippine Statistics Authority,{' '}
                  <em>Highlights of the National Capital Region (NCR) Population, 2024 Census of Population
                  (2024 POPCEN)</em> — official barangay-level population counts for all 17 NCR cities and
                  municipalities, as of 1 July 2024.
                </div>

                <div style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.6, marginBottom: 14 }}>
                  <strong style={{ color: 'var(--ink)' }}>Why Manila looks empty:</strong>{' '}
                  the PSA data covers
                  Manila too, but Manila&rsquo;s 897 individually numbered barangays aren&rsquo;t available as mapped
                  boundaries in either of the two geographic sources checked for this project — so there&rsquo;s
                  no reliable coordinate to plot each one at. Every other NCR city/municipality (99.6% of the
                  matched population) uses real barangay boundaries. Manila will be filled in once a usable
                  boundary source is found.
                </div>

                <a
                  href="https://psa.gov.ph/content/highlights-national-capital-region-ncr-population-2024-census-population-2024-popcen"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 11, color: 'var(--ink)', textDecoration: 'underline' }}
                >
                  View the PSA source page →
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
