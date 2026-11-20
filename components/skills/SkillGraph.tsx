'use client';

import { forceCollide, forceManyBody, forceSimulation, forceX, forceY } from 'd3-force';
import type { SimulationNodeDatum } from 'd3-force';
import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { clusters, entities, skills } from '@/content/skills';
import type { EntityId, SkillClusterId } from '@/content/types';
import { readToken } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';
import styles from './Skills.module.css';

export type Filter = SkillClusterId | 'all';

interface GNode extends SimulationNodeDatum {
  id: string;
  label: string;
  type: 'skill' | 'entity';
  cluster?: SkillClusterId;
  usedIn: readonly EntityId[];
  core: boolean;
  r: number;
}

interface Palette {
  accent: string;
  text: string;
  muted: string;
  faint: string;
  border: string;
  surface: string;
  bg: string;
  entity: string;
}

interface Props {
  active: string | null;
  filter: Filter;
  onHover: (id: string | null) => void;
  onPick: (id: string) => void;
  reduced: boolean;
}

const entityIds = Object.keys(entities) as EntityId[];

export default function SkillGraph({ active, filter, onHover, onPick, reduced }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const { theme } = usePrefs();
  const palette = useRef<Palette | null>(null);
  const view = useRef({ active, filter });
  const nodesRef = useRef<GNode[]>([]);
  const hubsRef = useRef(new Map<SkillClusterId, { x: number; y: number }>());
  const drawRef = useRef<() => void>(() => {});
  const findRef = useRef<(x: number, y: number) => GNode | undefined>(() => undefined);

  // Track container size
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(Math.min(640, Math.max(420, w * 0.6)));
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Theme-aware colours from tokens
  useEffect(() => {
    palette.current = {
      accent: readToken('--c-accent'),
      text: readToken('--c-text'),
      muted: readToken('--c-text-muted'),
      faint: readToken('--c-text-faint'),
      border: readToken('--c-border-strong'),
      surface: readToken('--c-surface-2'),
      bg: readToken('--c-bg'),
      entity: readToken('--c-tenant-b'),
    };
    drawRef.current();
  }, [theme]);

  // Re-draw on interaction (no simulation restart → stays at 60fps)
  useEffect(() => {
    view.current = { active, filter };
    drawRef.current();
  }, [active, filter]);

  // Build + run the simulation for the current size
  useEffect(() => {
    const el = canvas.current;
    if (!el || !size) return;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const { w, h } = size;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    el.width = w * dpr;
    el.height = h * dpr;
    const narrow = w < 640;
    const cx = w / 2;
    const cy = h / 2;

    const hubs = new Map<SkillClusterId, { x: number; y: number }>();
    clusters.forEach((c, i) => {
      const a = (i / clusters.length) * Math.PI * 2 - Math.PI / 2;
      hubs.set(c.id, { x: cx + Math.cos(a) * w * 0.34, y: cy + Math.sin(a) * h * 0.36 });
    });
    hubsRef.current = hubs;

    const er = Math.min(w, h) * 0.13;
    const nodes: GNode[] = [
      ...entityIds.map((id, i) => {
        const a = (i / entityIds.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * er * 1.5;
        const y = cy + Math.sin(a) * er;
        return {
          id: `e:${id}`,
          label: entities[id].label,
          type: 'entity' as const,
          usedIn: [],
          core: true,
          r: 7,
          x,
          y,
          fx: x,
          fy: y,
        };
      }),
      ...skills.map((s) => {
        const hub = hubs.get(s.cluster) ?? { x: cx, y: cy };
        return {
          id: s.id,
          label: s.label,
          type: 'skill' as const,
          cluster: s.cluster,
          usedIn: s.usedIn,
          core: Boolean(s.core),
          r: s.core ? 5.5 : 3.5,
          x: hub.x + (Math.random() - 0.5) * 40,
          y: hub.y + (Math.random() - 0.5) * 40,
        };
      }),
    ];
    nodesRef.current = nodes;
    const byId = new Map(nodes.map((n) => [n.id, n]));

    const sim = forceSimulation<GNode>(nodes)
      .force('charge', forceManyBody<GNode>().strength(narrow ? -10 : -24))
      .force(
        'collide',
        forceCollide<GNode>((n) =>
          narrow ? n.r + 8 : Math.max(n.r + 6, n.label.length * 3.1 + 4),
        ).iterations(2),
      )
      .force(
        'x',
        forceX<GNode>((n) => (n.cluster ? (hubs.get(n.cluster)?.x ?? cx) : cx)).strength(0.14),
      )
      .force(
        'y',
        forceY<GNode>((n) => (n.cluster ? (hubs.get(n.cluster)?.y ?? cy) : cy)).strength(0.14),
      )
      .alphaDecay(0.035);

    const draw = () => {
      const p = palette.current;
      if (!p) return;
      const { active: act, filter: flt } = view.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const activeNode = act ? byId.get(act) : undefined;
      const litSkills = new Set<string>();
      const litEntities = new Set<string>();
      if (activeNode?.type === 'skill') {
        litSkills.add(activeNode.id);
        activeNode.usedIn.forEach((e) => litEntities.add(`e:${e}`));
      } else if (activeNode?.type === 'entity') {
        litEntities.add(activeNode.id);
        const eid = activeNode.id.slice(2);
        nodes.forEach((n) => {
          if (n.type === 'skill' && n.usedIn.includes(eid as EntityId)) litSkills.add(n.id);
        });
      }
      const focusMode = Boolean(activeNode);
      const visible = (n: GNode) => flt === 'all' || n.type === 'entity' || n.cluster === flt;

      // Cluster labels
      ctx.font = `600 11px ${getComputedStyle(el).fontFamily}`;
      ctx.textAlign = 'center';
      // Cluster labels sit just above each cluster's live bounding box
      const boxes = new Map<SkillClusterId, { minY: number; sumX: number; n: number }>();
      for (const n of nodes) {
        if (!n.cluster || n.x === undefined || n.y === undefined) continue;
        const b = boxes.get(n.cluster) ?? { minY: Infinity, sumX: 0, n: 0 };
        b.minY = Math.min(b.minY, n.y - n.r);
        b.sumX += n.x;
        b.n += 1;
        boxes.set(n.cluster, b);
      }
      clusters.forEach((c) => {
        const b = boxes.get(c.id);
        if (!b) return;
        ctx.globalAlpha = flt === 'all' || flt === c.id ? 0.9 : 0.25;
        ctx.fillStyle = p.faint;
        ctx.fillText(c.label.toUpperCase(), b.sumX / b.n, Math.max(14, b.minY - 12));
      });

      // Dependency edges: skill → role/project
      nodes.forEach((n) => {
        const { x: nx, y: ny } = n;
        if (n.type !== 'skill' || nx === undefined || ny === undefined) return;
        n.usedIn.forEach((e) => {
          const t = byId.get(`e:${e}`);
          if (!t || t.x === undefined || t.y === undefined) return;
          const lit = litSkills.has(n.id) && litEntities.has(t.id);
          if (focusMode && !lit) return;
          ctx.globalAlpha = lit ? 0.9 : visible(n) ? 0.12 : 0.04;
          ctx.strokeStyle = lit ? p.accent : p.border;
          ctx.lineWidth = lit ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(t.x, t.y);
          ctx.stroke();
        });
      });

      // Nodes + labels
      nodes.forEach((n) => {
        if (n.x === undefined || n.y === undefined) return;
        const lit = n.type === 'skill' ? litSkills.has(n.id) : litEntities.has(n.id);
        let alpha = visible(n) ? 1 : 0.15;
        if (focusMode && !lit) alpha *= 0.3;
        ctx.globalAlpha = alpha;

        if (n.type === 'entity') {
          const s = n.r * 2;
          ctx.fillStyle = lit ? p.entity : p.surface;
          ctx.strokeStyle = p.entity;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(n.x - s / 2, n.y - s / 2, s, s, 3);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = lit ? p.accent : n.core ? p.text : p.muted;
          ctx.beginPath();
          ctx.arc(n.x, n.y, lit ? n.r + 2 : n.r, 0, Math.PI * 2);
          ctx.fill();
          if (lit) {
            ctx.globalAlpha = 0.25;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r + 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = alpha;
          }
        }

        const showLabel = !narrow || n.core || lit;
        if (showLabel) {
          ctx.font = `${n.type === 'entity' || n.core ? 500 : 400} ${n.type === 'entity' ? 12 : 11}px ${getComputedStyle(el).fontFamily}`;
          ctx.fillStyle = lit ? p.text : n.type === 'entity' ? p.text : p.muted;
          ctx.fillText(n.label, n.x, n.y + n.r + 13);
        }
      });
      ctx.globalAlpha = 1;
    };

    drawRef.current = draw;
    findRef.current = (x, y) => sim.find(x, y, 26);

    if (reduced) {
      sim.stop();
      sim.tick(300);
      draw();
    } else {
      sim.on('tick', draw);
    }
    return () => {
      sim.stop();
      sim.on('tick', null);
    };
  }, [size, reduced]);

  const pointAt = (e: MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return findRef.current(e.clientX - r.left, e.clientY - r.top);
  };

  return (
    <div ref={wrap} className={styles.canvasWrap}>
      <canvas
        ref={canvas}
        className={styles.canvas}
        data-size={size ? 'ready' : 'pending'}
        aria-hidden="true"
        onPointerMove={(e) => {
          const n = pointAt(e);
          e.currentTarget.dataset.hover = n ? 'true' : 'false';
          onHover(n ? n.id : null);
        }}
        onPointerLeave={() => onHover(null)}
        onClick={(e) => {
          const n = pointAt(e);
          if (n) onPick(n.id);
        }}
      />
    </div>
  );
}
