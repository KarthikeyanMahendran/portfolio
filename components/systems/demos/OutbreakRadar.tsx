'use client';

import { useEffect, useMemo, useState } from 'react';
import { emit } from '@/lib/events';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { mulberry32 } from './rng';
import styles from './OutbreakRadar.module.css';

/* ── Simulated geography + cases (DEMO DATA — not real patients or places) ── */

const R = 44;
const HW = Math.sqrt(3) * R; // hex width
const COLS = 4;
const ROWS = 3;
const PAD = 12;
const W = COLS * HW + HW / 2 + PAD * 2;
const H = R * 2 + (ROWS - 1) * 1.5 * R + PAD * 2;

const WINDOW_H = 72;
const SPAN_H = 168;
const ALERT_AT = 4;

interface District {
  id: string;
  cx: number;
  cy: number;
  points: string;
}

interface Case {
  id: number;
  district: string;
  hour: number;
  x: number;
  y: number;
}

const districts: District[] = Array.from({ length: COLS * ROWS }, (_, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const cx = PAD + HW / 2 + col * HW + (row % 2 ? HW / 2 : 0);
  const cy = PAD + R + row * 1.5 * R;
  const points = Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 180) * (60 * k - 30);
    return `${(cx + (R - 2) * Math.cos(a)).toFixed(1)},${(cy + (R - 2) * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return { id: `D-${String(i + 1).padStart(2, '0')}`, cx, cy, points };
});

function simulateCases(): Case[] {
  const rand = mulberry32(72);
  const out: Case[] = [];
  const add = (d: District, hour: number) => {
    const ang = rand() * Math.PI * 2;
    const rad = Math.sqrt(rand()) * (R * 0.6);
    out.push({
      id: out.length,
      district: d.id,
      hour,
      x: d.cx + Math.cos(ang) * rad,
      y: d.cy + Math.sin(ang) * rad,
    });
  };
  // Background noise across all districts
  for (let i = 0; i < 34; i++) {
    const d = districts[Math.floor(rand() * districts.length)];
    if (d) add(d, rand() * SPAN_H);
  }
  // Two simulated outbreaks
  const bursts: [number, number, number, number][] = [
    [5, 30, 64, 7],
    [10, 104, 150, 8],
  ];
  for (const [di, from, to, n] of bursts) {
    const d = districts[di];
    if (!d) continue;
    for (let i = 0; i < n; i++) add(d, from + rand() * (to - from));
  }
  return out.sort((a, b) => a.hour - b.hour);
}

const allCases = simulateCases();

export default function OutbreakRadar({ compact = false }: { compact?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [hour, setHour] = useState(compact ? 60 : 24);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!reduced) setPlaying(true);
  }, [reduced]);

  useEffect(() => {
    if (!playing) return;
    // Plays through the week once, then stops (no endless loop).
    const id = setInterval(() => setHour((h) => Math.min(SPAN_H, h + 1)), 90);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (hour >= SPAN_H) setPlaying(false);
  }, [hour]);

  const inWindow = useMemo(
    () => allCases.filter((c) => c.hour <= hour && c.hour > hour - WINDOW_H),
    [hour],
  );
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of inWindow) m.set(c.district, (m.get(c.district) ?? 0) + 1);
    return m;
  }, [inWindow]);
  const alerts = useMemo(
    () => [...counts.entries()].filter(([, n]) => n >= ALERT_AT).map(([d, n]) => ({ d, n })),
    [counts],
  );
  const alertKey = alerts.map((a) => a.d).join(',');

  useEffect(() => {
    if (alertKey) emit('radar.cluster', alertKey);
  }, [alertKey]);

  const day = Math.floor(hour / 24) + 1;

  return (
    <div className={styles.radar} data-compact={compact}>
      <div className={styles.bar}>
        <span className={styles.badge}>simulation · demo data</span>
        <span className={styles.clock}>
          day {day} · {String(hour % 24).padStart(2, '0')}:00 · window {WINDOW_H}h
        </span>
      </div>

      <svg
        className={styles.map}
        viewBox={`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`}
        role="img"
        aria-label={`Simulated outbreak radar over 12 fictional districts. ${inWindow.length} cases in the last 72 hours. ${
          alerts.length ? `Clusters in ${alerts.map((a) => a.d).join(' and ')}.` : 'No clusters.'
        }`}
      >
        {districts.map((d) => {
          const n = counts.get(d.id) ?? 0;
          const alert = n >= ALERT_AT;
          return (
            <g
              key={d.id}
              className={styles.district}
              data-alert={alert}
              data-level={Math.min(3, n)}
            >
              <polygon points={d.points} />
              <text x={d.cx} y={d.cy - R + 18} textAnchor="middle" className={styles.dLabel}>
                {d.id}
              </text>
              {alert ? <circle className={styles.ring} cx={d.cx} cy={d.cy} r={R * 0.72} /> : null}
            </g>
          );
        })}
        {inWindow.map((c) => {
          const age = (hour - c.hour) / WINDOW_H; // 0 fresh → 1 expiring
          return (
            <circle
              key={c.id}
              className={styles.case}
              data-clustered={(counts.get(c.district) ?? 0) >= ALERT_AT}
              data-age={age < 0.33 ? 'fresh' : age < 0.66 ? 'mid' : 'old'}
              cx={c.x}
              cy={c.y}
              r={3.2}
            />
          );
        })}
      </svg>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.play}
          onClick={() => {
            if (!playing && hour >= SPAN_H) setHour(0);
            setPlaying((p) => !p);
          }}
          aria-pressed={playing}
        >
          {playing ? 'pause' : hour >= SPAN_H ? 'replay' : 'play'}
        </button>
        <label className={styles.scrub}>
          <span className="visually-hidden">Simulation hour</span>
          <input
            type="range"
            min={0}
            max={SPAN_H}
            value={hour}
            onChange={(e) => {
              setPlaying(false);
              setHour(Number(e.target.value));
            }}
          />
        </label>
      </div>

      <p className={styles.alerts} aria-live={playing ? 'off' : 'polite'}>
        {alerts.length === 0 ? (
          <span>no clusters · {inWindow.length} cases in window</span>
        ) : (
          alerts.map((a) => (
            <span key={a.d} className={styles.alert}>
              ⚠ cluster {a.d} · {a.n} cases / 72h
            </span>
          ))
        )}
      </p>
    </div>
  );
}
