'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { MAP_IMAGE } from '@/lib/seo';

const SVG_W = 900;
const SVG_H = 938;
const SVG_ASPECT = SVG_W / SVG_H;
const MIN_VBW = SVG_W / 8;   // max zoom = 8×
const MAX_VBW = SVG_W * 2;   // min zoom = 0.5×

// Returns the rendered scale and letterbox offsets for the current viewBox width.
// Uses preserveAspectRatio="xMidYMid meet" geometry.
function rendered(cw: number, ch: number, vbW: number) {
  const vbH = vbW / SVG_ASPECT;
  const scale = Math.min(cw / vbW, ch / vbH);
  return { scale, ox: (cw - vbW * scale) / 2, oy: (ch - (vbH * scale)) / 2 };
}

export default function TransitMapViewer() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mapRef  = useRef<HTMLDivElement>(null);
  const svgEl   = useRef<SVGSVGElement | null>(null);
  const lblRef  = useRef<HTMLDivElement>(null);

  // Viewbox state in refs — no React re-renders on every frame
  const vb   = useRef({ x: 0, y: 0, w: SVG_W });
  const drag = useRef<{ mx: number; my: number; vbx: number; vby: number } | null>(null);
  const pinch = useRef<{ dist: number } | null>(null);

  const [loaded, setLoaded] = useState(false);
  const [grabbing, setGrabbing] = useState(false);

  // Push current viewBox to the DOM and update the zoom label
  const apply = useCallback(() => {
    const { x, y, w } = vb.current;
    svgEl.current?.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${(w / SVG_ASPECT).toFixed(2)}`);
    if (lblRef.current) {
      lblRef.current.textContent = `${Math.round((SVG_W / w) * 100)}%`;
    }
  }, []);

  const zoomAt = useCallback((factor: number, sx: number, sy: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const { x, y, w } = vb.current;
    const r = rendered(el.clientWidth, el.clientHeight, w);

    // SVG-space point under the cursor / pinch centroid
    const svgPx = x + (sx - r.ox) / r.scale;
    const svgPy = y + (sy - r.oy) / r.scale;

    const newW = Math.min(MAX_VBW, Math.max(MIN_VBW, w / factor));
    const r2 = rendered(el.clientWidth, el.clientHeight, newW);

    vb.current = {
      w: newW,
      x: svgPx - (sx - r2.ox) / r2.scale,
      y: svgPy - (sy - r2.oy) / r2.scale,
    };
    apply();
  }, [apply]);

  // Fetch and inline the SVG so it renders as real vectors (no rasterisation)
  useEffect(() => {
    fetch('/Transit_Map.svg')
      .then(r => r.text())
      .then(text => {
        const container = mapRef.current;
        if (!container) return;
        // Make SVG fill its container; keep the viewBox intact — we'll update it dynamically
        const html = text
          .replace(/(<svg\b[^>]*?)\bwidth="[^"]*"/, '$1width="100%"')
          .replace(/(<svg\b[^>]*?)\bheight="[^"]*"/, '$1height="100%"');
        container.innerHTML = html;
        const svg = container.querySelector<SVGSVGElement>('svg');
        if (svg) {
          svg.style.display = 'block';
          svgEl.current = svg;
        }
        setLoaded(true);
      });
  }, []);

  // Non-passive wheel listener so we can call preventDefault
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !loaded) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1.12 : 0.893, e.clientX - rect.left, e.clientY - rect.top);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [loaded, zoomAt]);

  // ── Mouse ──────────────────────────────────────────────────────────────────

  const onMouseDown = (e: React.MouseEvent) => {
    drag.current = { mx: e.clientX, my: e.clientY, vbx: vb.current.x, vby: vb.current.y };
    setGrabbing(true);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!drag.current) return;
    const el = wrapRef.current!;
    const r = rendered(el.clientWidth, el.clientHeight, vb.current.w);
    vb.current.x = drag.current.vbx - (e.clientX - drag.current.mx) / r.scale;
    vb.current.y = drag.current.vby - (e.clientY - drag.current.my) / r.scale;
    apply();
  };

  const stopDrag = () => { drag.current = null; setGrabbing(false); };

  // ── Touch ──────────────────────────────────────────────────────────────────

  const onTouchStart = (e: React.TouchEvent) => {
    const el = wrapRef.current;
    if (!el) return;
    if (e.touches.length === 2) {
      pinch.current = {
        dist: Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY,
        ),
      };
      drag.current = null;
    } else {
      drag.current = { mx: e.touches[0].clientX, my: e.touches[0].clientY, vbx: vb.current.x, vby: vb.current.y };
      pinch.current = null;
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const el = wrapRef.current;
    if (!el) return;
    if (e.touches.length === 2 && pinch.current) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      const rect = el.getBoundingClientRect();
      const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
      const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
      if (pinch.current.dist > 0) zoomAt(dist / pinch.current.dist, cx, cy);
      pinch.current = { dist };
    } else if (e.touches.length === 1 && drag.current) {
      const r = rendered(el.clientWidth, el.clientHeight, vb.current.w);
      vb.current.x = drag.current.vbx - (e.touches[0].clientX - drag.current.mx) / r.scale;
      vb.current.y = drag.current.vby - (e.touches[0].clientY - drag.current.my) / r.scale;
      apply();
    }
  };

  const onTouchEnd = () => { drag.current = null; pinch.current = null; };

  // ── Controls ───────────────────────────────────────────────────────────────

  const fit = () => {
    vb.current = { x: 0, y: 0, w: SVG_W };
    apply();
  };

  const zoomCenter = (f: number) => {
    const el = wrapRef.current;
    if (!el) return;
    zoomAt(f, el.clientWidth / 2, el.clientHeight / 2);
  };

  const btn: React.CSSProperties = {
    width: 44, height: 44,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'var(--bg)', border: '1px solid var(--border)',
    borderRadius: 2, cursor: 'pointer',
    fontSize: 18, color: 'var(--ink)',
    fontFamily: 'var(--font-sans)', lineHeight: 1,
    WebkitTapHighlightColor: 'transparent',
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>

      {/* Controls — right side, above iOS home indicator */}
      <div style={{
        position: 'absolute',
        bottom: 'max(16px, calc(env(safe-area-inset-bottom) + 8px))',
        right: 'max(16px, env(safe-area-inset-right))',
        zIndex: 10,
        display: 'flex', flexDirection: 'column', gap: 2,
      }}>
        <button style={btn} onClick={() => zoomCenter(1.25)} title="Zoom in"
          onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg2)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg)')}>+</button>
        <button style={btn} onClick={() => zoomCenter(0.8)} title="Zoom out"
          onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg2)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg)')}>−</button>
        <button style={{ ...btn, fontSize: 15 }} onClick={fit} title="Fit to screen"
          onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg2)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg)')}>⤢</button>
      </div>

      {/* Zoom level — hidden on small screens to save space */}
      <div ref={lblRef} className="hidden md:block" style={{
        position: 'absolute',
        bottom: 'max(16px, calc(env(safe-area-inset-bottom) + 8px))',
        left: 'max(16px, env(safe-area-inset-left))',
        zIndex: 10,
        fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
        color: 'var(--ink3)', background: 'var(--bg)', border: '1px solid var(--border)',
        borderRadius: 2, padding: '6px 10px',
      }}>100%</div>

      {/* Raster preview — server-rendered so crawlers (Google Images) see a real <img>
          and visitors see the map instantly; fades out once the interactive SVG is in */}
      {/* eslint-disable-next-line @next/next/no-img-element -- static PNG, needs a stable URL for image search */}
      <img
        src={MAP_IMAGE.png}
        alt="MBT transit map of Metro Manila showing 7 proposed BRT lines — EDSA, Quezon Ave, C5, Osmeña, Roxas Blvd, Aurora Blvd and Ortigas Ave — with interchanges and existing LRT/MRT rail"
        width={2400}
        height={2510}
        fetchPriority="high"
        style={{
          position: 'absolute', inset: 0, zIndex: 1,
          width: '100%', height: '100%', objectFit: 'contain',
          background: 'var(--bg2)', pointerEvents: 'none',
          opacity: loaded ? 0 : 1, transition: 'opacity 200ms',
        }}
      />

      {/* Interaction surface */}
      <div
        ref={wrapRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{
          width: '100%', height: '100%',
          cursor: grabbing ? 'grabbing' : 'grab',
          userSelect: 'none', touchAction: 'none',
          background: 'var(--bg2)', overflow: 'hidden',
        }}
      >
        {/* SVG is injected here imperatively — React leaves this div's children alone */}
        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      </div>
    </div>
  );
}
