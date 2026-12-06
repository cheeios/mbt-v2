'use client';

// The animated half of the homepage EDSA teaser (data comes from EdsaDayPreview).
// Plays one modelled weekday on a loop while it's on screen; starts paused at 17:30 for
// people who prefer reduced motion. Kept free of maplibre and the traffic model so the
// homepage stays light.

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { MdPlayArrow, MdPause } from 'react-icons/md';

type Dir = 'fwd' | 'rev';

export interface EdsaDayData {
  frames: number[]; // clock times, hours
  segments: { start: number; end: number; from: string; to: string }[]; // shares of route length, north = 0
  speeds: Record<Dir, number[][]>; // [frame][segment] km/h
  trips: Record<Dir, number[]>; // [frame] minutes end to end
  dirs: Record<Dir, string>;
  ends: { north: string; south: string };
  lengthKm: number;
  limit: number;
  ticks: { name: string; at: number; major: boolean }[];
  mrt3: { start: number; end: number };
  stops: { ratio: number; color: string; label: string }[];
}

const START = 17.5;
const FRAME_MS = 250; // a quarter hour every 250 ms → one day in ~24 s

function clock(t: number) {
  const hh = Math.floor(t);
  const mm = Math.round((t - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function minutes(m: number) {
  return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min` : `${m} min`;
}

function hex(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Same colour scale as the map: linear between stops on speed ÷ limit.
function colorFor(ratio: number, stops: EdsaDayData['stops']) {
  if (ratio <= stops[0].ratio) return stops[0].color;
  const last = stops[stops.length - 1];
  if (ratio >= last.ratio) return last.color;
  const i = stops.findIndex((s) => s.ratio >= ratio);
  const a = stops[i - 1];
  const b = stops[i];
  const f = (ratio - a.ratio) / (b.ratio - a.ratio);
  const [ar, ag, ab] = hex(a.color);
  const [br, bg, bb] = hex(b.color);
  return `rgb(${Math.round(ar + (br - ar) * f)}, ${Math.round(ag + (bg - ag) * f)}, ${Math.round(ab + (bb - ab) * f)})`;
}

const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function EdsaDayStrip({ data }: { data: EdsaDayData }) {
  const startIndex = Math.max(0, data.frames.findIndex((t) => t >= START));
  const [i, setI] = useState(startIndex);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, () => true);
  const rootRef = useRef<HTMLElement>(null);

  // Auto-play only while on screen, unless the visitor paused it or prefers less motion.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion || userPaused) return;
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion, userPaused]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((n) => (n + 1) % data.frames.length), FRAME_MS);
    return () => clearInterval(id);
  }, [playing, data.frames.length]);

  const t = data.frames[i];
  const strip = (d: Dir) => (
    <div className="eds-bar" aria-hidden>
      {data.segments.map((seg, k) => (
        <span
          key={seg.from}
          style={{
            left: `${seg.start * 100}%`,
            width: `${(seg.end - seg.start) * 100}%`,
            background: colorFor(data.speeds[d][i][k] / data.limit, data.stops),
          }}
        />
      ))}
    </div>
  );

  return (
    <section ref={rootRef} className="eds" aria-labelledby="eds-title">
      <style>{CSS}</style>
      <div className="eds-inner">
        <div className="eds-head">
          <h2 id="eds-title">A day on EDSA</h2>
          <span className="eds-rule" />
          <Link href="/simulation" className="eds-head-link">
            Full simulation →
          </Link>
        </div>

        <div className="eds-grid">
          <div className="eds-side">
            <div className="eds-clock" aria-live="off">
              {clock(t)}
            </div>
            <div className="eds-modelled">Modelled · not live data</div>
            <div className="eds-controls">
              <button
                type="button"
                className="eds-play"
                aria-label={playing ? 'Pause' : 'Play the day'}
                onClick={() => {
                  setUserPaused(playing);
                  setPlaying(!playing);
                }}
              >
                {playing ? <MdPause size={20} /> : <MdPlayArrow size={20} />}
              </button>
              <input
                type="range"
                min={0}
                max={data.frames.length - 1}
                value={i}
                aria-label="Time of day"
                aria-valuetext={clock(t)}
                onChange={(e) => {
                  setUserPaused(true);
                  setPlaying(false);
                  setI(Number(e.target.value));
                }}
              />
            </div>
            <p className="eds-lead">
              A modelled weekday on EDSA&rsquo;s {data.lengthKm} km, {data.ends.north} to {data.ends.south}.
              Rush hour builds one way, then the other — MRT-3 alongside runs the same all day.
            </p>
          </div>

          <div className="eds-strips">
            <div className="eds-row-label">
              <span>{data.dirs.fwd} →</span>
              <b>{minutes(data.trips.fwd[i])}</b>
            </div>
            {strip('fwd')}

            <div className="eds-ticks" aria-hidden>
              {data.ticks.map((tk) => (
                <span key={tk.name} className={tk.major ? 'major' : ''} style={{ left: `${tk.at * 100}%` }}>
                  {tk.name}
                </span>
              ))}
            </div>

            {strip('rev')}
            <div className="eds-row-label">
              <span>← {data.dirs.rev}</span>
              <b>{minutes(data.trips.rev[i])}</b>
            </div>

            <div className="eds-rail" aria-hidden>
              <span style={{ left: `${data.mrt3.start * 100}%`, width: `${(data.mrt3.end - data.mrt3.start) * 100}%` }} />
            </div>
            <div className="eds-rail-label" style={{ paddingLeft: `${data.mrt3.start * 100}%` }}>
              MRT-3 · North Ave to Taft · same timetable all day
            </div>

            <p className="sr-only">
              At {clock(t)} on a modelled weekday, a trip along EDSA takes {minutes(data.trips.fwd[i])}{' '}
              {data.dirs.fwd.toLowerCase()} and {minutes(data.trips.rev[i])} {data.dirs.rev.toLowerCase()}.
            </p>

            <div className="eds-foot">
              <div className="eds-legend" aria-hidden>
                <span
                  className="eds-legend-bar"
                  style={{
                    background: `linear-gradient(90deg, ${data.stops
                      .map((s, k) => `${s.color} ${(k / (data.stops.length - 1)) * 100}%`)
                      .join(', ')})`,
                  }}
                />
                <span className="eds-legend-labels">
                  <span>{data.stops[0].label}</span>
                  <span>{data.stops[data.stops.length - 1].label}</span>
                </span>
              </div>
              <Link href={`/simulation?road=edsa&t=${clock(t)}`} className="eds-cta">
                Open EDSA at {clock(t)} in the full simulation →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CSS = `
.eds { border-bottom: 1px solid var(--border); padding: 60px 40px; }
.eds-inner { max-width: 1100px; margin: 0 auto; }
.eds-head { display: flex; align-items: center; gap: 14px; margin-bottom: 32px; }
.eds-head h2 { margin: 0; font: inherit; font-size: 10px; letter-spacing: 0.25em; text-transform: uppercase; color: var(--ink3); font-weight: 400; }
.eds-rule { flex: 1; height: 1px; background: var(--border); }
.eds-head-link { font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--ink3); text-decoration: none; }
.eds-head-link:hover { color: var(--ink); }
.eds-grid { display: grid; grid-template-columns: 260px 1fr; gap: 48px; align-items: start; }
.eds-clock { font-family: var(--font-serif); font-size: 64px; line-height: 1; color: var(--ink); font-variant-numeric: tabular-nums; }
.eds-modelled { margin-top: 8px; font-size: 9.5px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink2); }
.eds-controls { display: flex; align-items: center; gap: 12px; margin-top: 20px; }
.eds-controls input { flex: 1; accent-color: var(--ink); min-width: 0; }
.eds-play {
  width: 40px; height: 40px; border-radius: 50%; border: none; cursor: pointer; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; background: var(--ink); color: var(--bg);
}
.eds-lead { margin: 18px 0 0; font-size: 13.5px; line-height: 1.6; color: var(--ink2); }
.eds-strips { padding-top: 6px; }
.eds-row-label { display: flex; justify-content: space-between; gap: 12px; font-size: 12px; color: var(--ink2); margin: 4px 0 6px; }
.eds-row-label b { color: var(--ink); font-weight: 600; font-variant-numeric: tabular-nums; }
.eds-bar { position: relative; height: 18px; border-radius: 4px; overflow: hidden; background: var(--bg2); }
.eds-bar span { position: absolute; top: 0; bottom: 0; box-shadow: inset -2px 0 0 var(--bg); transition: background 0.24s linear; }
.eds-ticks { position: relative; height: 26px; }
.eds-ticks span {
  position: absolute; top: 50%; transform: translate(-50%, -50%); font-size: 10.5px; color: var(--ink3); white-space: nowrap;
}
.eds-ticks span:first-child { transform: translate(0, -50%); }
.eds-ticks span:last-child { transform: translate(-100%, -50%); }
.eds-rail { position: relative; height: 4px; margin-top: 18px; }
.eds-rail span { position: absolute; top: 0; height: 4px; border-radius: 2px; background: #5B21B6; }
[data-theme="dark"] .eds-rail span { background: #B69CFF; }
.eds-rail-label { margin-top: 6px; font-size: 11px; color: var(--ink2); white-space: nowrap; }
.eds-foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-top: 28px; flex-wrap: wrap; }
.eds-legend { width: 180px; }
.eds-legend-bar { display: block; height: 6px; border-radius: 3px; }
.eds-legend-labels { display: flex; justify-content: space-between; margin-top: 4px; font-size: 10.5px; color: var(--ink3); }
.eds-cta { font-size: 13px; font-weight: 600; color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 760px) {
  .eds { padding: 48px 20px; }
  .eds-grid { grid-template-columns: 1fr; gap: 28px; }
  .eds-clock { font-size: 52px; }
  .eds-ticks span:not(.major) { display: none; }
  .eds-rail-label { padding-left: 0 !important; }
}
@media (prefers-reduced-motion: reduce) { .eds-bar span { transition: none; } }
`;
