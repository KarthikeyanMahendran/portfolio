'use client';

import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { useId, useMemo, useState } from 'react';
import { emit } from '@/lib/events';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { cities, influencers, rank } from './influenzoData';
import type { Mode } from './influenzoData';
import styles from './InfluenzoMap.module.css';

const W = 360;
const H = 400;
const LON = [67.5, 94] as const;
const LAT = [8, 34] as const;

const project = (lat: number, lon: number) => ({
  x: ((lon - LON[0]) / (LON[1] - LON[0])) * (W - 40) + 20,
  y: ((LAT[1] - lat) / (LAT[1] - LAT[0])) * (H - 40) + 20,
});

const cityXY = new Map(cities.map((c) => [c.id, { ...project(c.lat, c.lon), name: c.name }]));
const MODES: { id: Mode; label: string }[] = [
  { id: 'balanced', label: 'balanced' },
  { id: 'budget', label: 'budget' },
  { id: 'top-rated', label: 'top rated' },
];
const costLabel = ['', '₹', '₹₹', '₹₹₹'] as const;

export default function InfluenzoMap() {
  const [influencerId, setInfluencerId] = useState(influencers[0]?.id ?? '');
  const [mode, setMode] = useState<Mode>('balanced');
  const reduced = usePrefersReducedMotion();
  const name = useId();
  const influencer = influencers.find((i) => i.id === influencerId) ?? influencers[0];
  const results = useMemo(() => (influencer ? rank(influencer, mode) : []), [influencer, mode]);

  const pick = (id: string) => {
    setInfluencerId(id);
    emit('influenzo.influencer', id);
  };

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <span className={styles.badge}>demo data</span>
        <fieldset className={styles.people}>
          <legend className={styles.legend}>influencer</legend>
          {influencers.map((inf) => (
            <label key={inf.id} className={styles.person}>
              <input
                type="radio"
                name={`${name}-inf`}
                checked={inf.id === influencerId}
                onChange={() => pick(inf.id)}
              />
              <span>
                <strong>{inf.handle}</strong>
                <small>
                  {inf.niche} · {inf.followers}
                </small>
              </span>
            </label>
          ))}
        </fieldset>
        <fieldset className={styles.modes}>
          <legend className={styles.legend}>rank by</legend>
          {MODES.map((md) => (
            <label key={md.id} className={styles.mode}>
              <input
                type="radio"
                name={`${name}-mode`}
                checked={mode === md.id}
                onChange={() => setMode(md.id)}
              />
              <span>{md.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={styles.body}>
        <svg
          className={styles.map}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Stylised map of Indian cities showing the top ${results.length} recommendations for ${influencer?.handle}: ${results
            .map((r) => `${r.spot.name} in ${cityXY.get(r.spot.city)?.name}`)
            .join('; ')}.`}
        >
          {cities.map((c) => {
            const p = cityXY.get(c.id);
            if (!p) return null;
            return (
              <g key={c.id} className={styles.city}>
                <circle cx={p.x} cy={p.y} r={2.5} />
                <text x={p.x + 6} y={p.y + 3}>
                  {c.name}
                </text>
              </g>
            );
          })}
          <LazyMotion features={domAnimation} strict>
            <AnimatePresence>
              {results.map((r, i) => {
                const p = cityXY.get(r.spot.city);
                if (!p) return null;
                // Nudge pins that share a city
                const dup = results.slice(0, i).filter((x) => x.spot.city === r.spot.city).length;
                return (
                  <m.g
                    key={`${influencerId}-${mode}-${r.spot.id}`}
                    className={styles.pin}
                    data-kind={r.spot.kind}
                    initial={reduced ? false : { opacity: 0, y: -18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: reduced ? 0 : i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <circle cx={p.x + dup * 14} cy={p.y - 14} r={9} />
                    <text x={p.x + dup * 14} y={p.y - 10.5} textAnchor="middle">
                      {i + 1}
                    </text>
                    <path d={`M${p.x + dup * 14} ${p.y - 5} L${p.x} ${p.y}`} />
                  </m.g>
                );
              })}
            </AnimatePresence>
          </LazyMotion>
        </svg>

        <ol className={styles.list} role="list" aria-label="Ranked recommendations">
          {results.map((r, i) => (
            <li key={r.spot.id} className={styles.item}>
              <span className={styles.rank}>{i + 1}</span>
              <div className={styles.itemBody}>
                <p className={styles.spot}>
                  {r.spot.name}
                  <span className={styles.kind} data-kind={r.spot.kind}>
                    {r.spot.kind}
                  </span>
                </p>
                <p className={styles.sub}>
                  {cityXY.get(r.spot.city)?.name} · ★ {r.spot.rating.toFixed(1)} ·{' '}
                  {costLabel[r.spot.cost]}
                </p>
                <svg
                  className={styles.bars}
                  viewBox="0 0 100 6"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <rect
                    className={styles.barRating}
                    x={0}
                    y={0}
                    width={r.parts.rating * 33}
                    height={6}
                  />
                  <rect
                    className={styles.barRel}
                    x={33.5}
                    y={0}
                    width={r.parts.relevance * 33}
                    height={6}
                  />
                  <rect
                    className={styles.barCost}
                    x={67}
                    y={0}
                    width={r.parts.cost * 33}
                    height={6}
                  />
                </svg>
              </div>
              <span className={styles.score}>{(r.score * 100).toFixed(0)}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className={styles.caption}>
        Score = rating (amber bar) · relevance to the influencer’s niche (teal) · affordability
        (green). Stylised city positions, not a map. Handles, spots and ratings are invented demo
        data.
      </p>
    </div>
  );
}
