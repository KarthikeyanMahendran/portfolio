import { heroEdges, heroGraphLabel, heroNodes } from './graphData';
import styles from './HeroGraph2D.module.css';

const SIZE = 400;
const C = SIZE / 2;
const R = 150;

const positions = new Map(
  heroNodes.map((label, i) => {
    const a = (i / heroNodes.length) * Math.PI * 2 - Math.PI / 2;
    return [label, { x: C + Math.cos(a) * R, y: C + Math.sin(a) * R }] as const;
  }),
);

/**
 * Lightweight SVG stand-in for the 3D graph: used on mobile, with reduced motion,
 * and as the static fallback while the WebGL chunk loads.
 */
export function HeroGraph2D({ animated = true }: { animated?: boolean }) {
  return (
    <svg
      className={styles.svg}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label={heroGraphLabel}
      data-animated={animated}
    >
      <circle className={styles.orbit} cx={C} cy={C} r={R} />
      {heroEdges.map(([a, b], i) => {
        const p = positions.get(a);
        const q = positions.get(b);
        if (!p || !q) return null;
        return (
          <g key={`${a}-${b}`}>
            <line className={styles.edge} x1={p.x} y1={p.y} x2={q.x} y2={q.y} />
            <line
              className={styles.packet}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              pathLength={100}
              data-lane={i % 4}
            />
          </g>
        );
      })}
      {heroNodes.map((label) => {
        const p = positions.get(label);
        if (!p) return null;
        const below = p.y > C;
        return (
          <g key={label} className={styles.node}>
            <circle className={styles.halo} cx={p.x} cy={p.y} r={14} />
            <circle className={styles.core} cx={p.x} cy={p.y} r={5} />
            <text
              className={styles.label}
              x={p.x}
              y={below ? p.y + 30 : p.y - 22}
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
