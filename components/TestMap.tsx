'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Map,
  Popup,
  NavigationControl,
  LngLatBounds,
  setWorkerUrl,
  type LngLat,
  type ExpressionSpecification,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { LINES } from '@/data/lines';
import { MAIN_ROUTES, SUB_ROUTES, RAIL_ROUTES } from '@/data/routes';
import { RAIL_LINES } from '@/data/rail-lines';
import { HEAT_POINTS } from '@/data/heatpoints';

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

interface LayerMeta {
  label: string;
  baseWidth: number;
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

  const [mapReady, setMapReady] = useState(false);
  const [showMain, setShowMain] = useState(true);
  const [showFeeders, setShowFeeders] = useState(true);
  const [showTertiary, setShowTertiary] = useState(true);
  const [showRail, setShowRail] = useState(false);
  const [showCommercial, setShowCommercial] = useState(false);
  const [showResidential, setShowResidential] = useState(false);
  const [showUniversity, setShowUniversity] = useState(false);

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
    mapRef.current = map;

    const popup = new Popup({ closeButton: false, closeOnClick: false, offset: 10 });
    popupRef.current = popup;

    map.on('load', () => {
      let bounds: LngLatBounds | null = null;
      const extend = (coords: [number, number][]) => {
        for (const c of coords) bounds = bounds ? bounds.extend(c) : new LngLatBounds(c, c);
      };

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
          'heatmap-color': heatColor('14,124,134'), // teal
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
          'heatmap-color': heatColor('74,72,69'), // gray, matches --ink2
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
          'heatmap-color': heatColor('63,59,140'), // indigo
        },
      });
      for (const p of HEAT_POINTS) extend([[p.lon, p.lat]]);

      // Existing rail (LRT/MRT/NSCR/MMSP) — real infrastructure, not part of the MBT proposal.
      // Drawn first (so the BRT proposal renders on top of it) with a dark casing under the
      // line's own color, so it reads as "existing" at a glance even where colors coincide.
      for (const route of RAIL_ROUTES) {
        const rail = RAIL_LINES.find((r) => r.id === route.railId);
        if (!rail) continue;
        const coordinates = route.gps.map(([lat, lon]) => [lon, lat] as [number, number]);
        const sourceId = `rail-${route.railId}`;
        const casingId = `${sourceId}-casing`;
        const railLineId = `${sourceId}-line`;
        const baseWidth = 6;

        map.addSource(sourceId, {
          type: 'geojson',
          data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates } },
        });
        map.addLayer({
          id: casingId,
          type: 'line',
          source: sourceId,
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': '#1A1917', 'line-width': baseWidth + 2.5 },
        });
        map.addLayer({
          id: railLineId,
          type: 'line',
          source: sourceId,
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': rail.color, 'line-width': baseWidth, 'line-dasharray': [3, 2] },
        });

        railLayerIds.current.push(casingId, railLineId);
        const label = `${rail.name} — ${rail.fullName}`;
        layerMeta.current[casingId] = { label, baseWidth: baseWidth + 2.5 };
        layerMeta.current[railLineId] = { label, baseWidth };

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
        layerMeta.current[layerId] = { label: `L${line.id} — ${line.name}`, baseWidth };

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

        const label = `L${route.lineId} · ${route.routeCode} — ${route.routeName ?? ''}${route.tertiary ? ' (tertiary)' : ''}`;
        layerMeta.current[layerId] = { label, baseWidth };

        extend(coordinates);
      }

      if (bounds) map.fitBounds(bounds, { padding: 60, duration: 0 });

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
          popup
            .setLngLat(lngLat)
            .setHTML(
              `<span style="font-family:'DM Sans',sans-serif;font-size:12px;font-weight:600;color:#1A1917;">${meta.label}</span>`
            )
            .addTo(map);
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

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: '10px 14px',
          fontSize: 12,
          color: 'var(--ink2)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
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
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input type="checkbox" checked={showRail} onChange={(e) => setShowRail(e.target.checked)} />
          Rail Lines
        </label>
        <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={showCommercial}
            onChange={(e) => setShowCommercial(e.target.checked)}
          />
          Commercial density
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={showResidential}
            onChange={(e) => setShowResidential(e.target.checked)}
          />
          Population Dense Area
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={showUniversity}
            onChange={(e) => setShowUniversity(e.target.checked)}
          />
          University density
        </label>
      </div>
    </div>
  );
}
