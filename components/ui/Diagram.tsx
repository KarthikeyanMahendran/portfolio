import type { Diagram as DiagramData } from '@/content/types';
import styles from './Diagram.module.css';

const NW = 168;
const NH = 52;

/** Static SVG architecture diagram driven by typed content. */
export function Diagram({ data, title }: { data: DiagramData; title: string }) {
  const byId = new Map(data.nodes.map((n) => [n.id, n]));
  const markerId = `arrow-${title.replace(/\W+/g, '-').toLowerCase()}`;

  return (
    <figure className={styles.figure}>
      <svg
        className={styles.svg}
        viewBox={`0 0 ${data.width} ${data.height}`}
        role="img"
        aria-label={data.description}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" className={styles.arrow} />
          </marker>
        </defs>
        {data.edges.map((e) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b) return null;
          // Attach to box edges: horizontal if mostly horizontal, else vertical.
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const horizontal = Math.abs(dx) > Math.abs(dy);
          const x1 = horizontal ? a.x + Math.sign(dx) * (NW / 2) : a.x;
          const y1 = horizontal ? a.y : a.y + Math.sign(dy) * (NH / 2);
          const x2 = horizontal ? b.x - Math.sign(dx) * (NW / 2 + 4) : b.x;
          const y2 = horizontal ? b.y : b.y - Math.sign(dy) * (NH / 2 + 4);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          const d = horizontal
            ? `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`
            : `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
          return (
            <g key={`${e.from}-${e.to}`}>
              <path d={d} className={styles.edge} markerEnd={`url(#${markerId})`} />
              {e.label ? (
                <text x={mx} y={my - 6} textAnchor="middle" className={styles.edgeLabel}>
                  {e.label}
                </text>
              ) : null}
            </g>
          );
        })}
        {data.nodes.map((n) => (
          <g key={n.id} className={styles.node} data-kind={n.kind ?? 'service'}>
            <rect x={n.x - NW / 2} y={n.y - NH / 2} width={NW} height={NH} rx={10} />
            <text
              x={n.x}
              y={n.sub ? n.y - 3 : n.y + 5}
              textAnchor="middle"
              className={styles.label}
            >
              {n.label}
            </text>
            {n.sub ? (
              <text x={n.x} y={n.y + 15} textAnchor="middle" className={styles.sub}>
                {n.sub}
              </text>
            ) : null}
          </g>
        ))}
      </svg>
      <figcaption className={styles.caption}>{data.description}</figcaption>
    </figure>
  );
}
