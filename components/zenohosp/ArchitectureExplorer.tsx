'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import { zenohosp } from '@/content/zenohosp';
import type { SwitchableTenant, TenantId } from '@/content/zenohosp';
import { emit } from '@/lib/events';
import { useInView, usePrefersReducedMotion } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';
import styles from './ArchitectureExplorer.module.css';

/** Auto-tour: time per module (keep in sync with the progress bar in the CSS). */
const STEP_MS = 2800;
/** After a manual pick, wait this long before the tour resumes. */
const MANUAL_HOLD_MS = 10000;

const W = 1000;
const H = 560;
const NODE_W = 132;
const NODE_H = 56;

const tenantPos: Record<TenantId, { x: number; y: number }> = {
  a: { x: 90, y: 150 },
  b: { x: 90, y: 260 },
  c: { x: 90, y: 370 },
};
const gateway = { x: 315, y: 260 };
const cols = [560, 720, 880] as const;
const rows = [110, 230, 350] as const;
const dbY = 486;
const partitionX: Record<TenantId, number> = { a: 560, b: 720, c: 880 };

const modulePos = new Map(
  zenohosp.modules.map((m, i) => [m.id, { x: cols[i % 3] ?? 0, y: rows[Math.floor(i / 3)] ?? 0 }]),
);

/** Horizontal S-curve segment (no move-to) ending at x2,y2. */
function seg(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  return `C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}

function curve(x1: number, y1: number, x2: number, y2: number) {
  return `M${x1} ${y1} ${seg(x1, y1, x2, y2)}`;
}

/** tenant → gateway → module → that tenant's data partition, as one path. */
function flowPath(tenant: TenantId, moduleId: string) {
  const t = tenantPos[tenant];
  const m = modulePos.get(moduleId) ?? { x: 0, y: 0 };
  const px = partitionX[tenant];
  const gx1 = gateway.x - 70;
  const gx2 = gateway.x + 70;
  return [
    curve(t.x + NODE_W / 2, t.y, gx1, gateway.y),
    `L${gx2} ${gateway.y}`,
    seg(gx2, gateway.y, m.x - NODE_W / 2, m.y),
    `M${m.x} ${m.y + NODE_H / 2}`,
    `C${m.x} ${m.y + 90} ${px} ${dbY - 90} ${px} ${dbY - 24}`,
  ].join(' ');
}

export function ArchitectureExplorer() {
  const [moduleId, setModuleId] = useState<string>('hms');
  const [tenant, setTenant] = useState<SwitchableTenant>('a');
  const reduced = usePrefersReducedMotion();
  const { recruiter } = usePrefs();
  const animate = !reduced && !recruiter;
  const pathId = useId().replace(/:/g, '');
  const groupName = useId();

  const active = zenohosp.modules.find((m) => m.id === moduleId) ?? zenohosp.modules[0];
  const tenantLabel = zenohosp.tenants.find((t) => t.id === tenant)?.label ?? '';
  const d = useMemo(() => flowPath(tenant, moduleId), [tenant, moduleId]);

  // Auto-tour: walk through every module, then switch tenant, while on screen.
  const [shellRef, inView] = useInView<HTMLDivElement>({ once: false, threshold: 0.3 });
  const [hovering, setHovering] = useState(false);
  const [tourOn, setTourOn] = useState(true);
  const [manualAt, setManualAt] = useState(0);
  const [held, setHeld] = useState(false);
  const running = animate && tourOn && inView && !hovering && !held;

  // A manual pick holds the tour, then it picks up from there
  useEffect(() => {
    if (!manualAt) return;
    setHeld(true);
    const id = setTimeout(() => setHeld(false), MANUAL_HOLD_MS);
    return () => clearTimeout(id);
  }, [manualAt]);

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      const mods = zenohosp.modules;
      const i = mods.findIndex((m) => m.id === moduleId);
      const next = mods[(i + 1) % mods.length];
      if (!next) return;
      if (i === mods.length - 1) setTenant((t) => (t === 'a' ? 'b' : 'a'));
      setModuleId(next.id);
      emit('zenohosp.trace', next.id);
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [running, moduleId]);

  const select = (id: string) => {
    setModuleId(id);
    setManualAt(Date.now());
    emit('zenohosp.module', id);
  };
  const switchTenant = (id: SwitchableTenant) => {
    setTenant(id);
    setManualAt(Date.now());
    emit('zenohosp.tenant', id);
  };

  return (
    <div className={styles.shell} ref={shellRef}>
      <div
        className={styles.explorer}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovering(false);
        }}
      >
        <div className={styles.stage}>
          <div className={styles.toolbar}>
            <fieldset className={styles.segment}>
              <legend className="visually-hidden">Request from tenant</legend>
              {zenohosp.switchable.map((id) => {
                const label = zenohosp.tenants.find((t) => t.id === id)?.label ?? id;
                return (
                  <label key={id} className={styles.segmentOption} data-tenant={id}>
                    <input
                      type="radio"
                      name={groupName}
                      value={id}
                      checked={tenant === id}
                      onChange={() => switchTenant(id)}
                    />
                    <span>{label}</span>
                  </label>
                );
              })}
            </fieldset>
            <p className={styles.legend} aria-hidden="true">
              <span className={styles.legendLine} data-tenant={tenant} /> live request path
            </p>
          </div>

          <svg
            className={styles.svg}
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`ZenoHosp multi-tenant architecture. Three tenant hospitals connect through a gateway to nine modules: ${zenohosp.modules
              .map((m) => m.name)
              .join(
                ', ',
              )}; each module reads and writes only the requesting tenant's data. Currently showing ${tenantLabel} calling ${active?.name}.`}
            data-tenant={tenant}
          >
            {/* tenant → gateway (all, faint) */}
            {zenohosp.tenants.map((t) => {
              const p = tenantPos[t.id];
              return (
                <path
                  key={t.id}
                  className={styles.edge}
                  d={curve(p.x + NODE_W / 2, p.y, gateway.x - 70, gateway.y)}
                />
              );
            })}
            {/* gateway → modules (all, faint) */}
            {zenohosp.modules.map((m) => {
              const p = modulePos.get(m.id);
              if (!p) return null;
              return (
                <path
                  key={m.id}
                  className={styles.edge}
                  data-active={m.id === moduleId}
                  d={curve(gateway.x + 70, gateway.y, p.x - NODE_W / 2, p.y)}
                />
              );
            })}

            {/* Active flow */}
            <path id={pathId} className={styles.flow} data-animate={animate} d={d} />
            {animate ? (
              <circle r={5} className={styles.packet}>
                <animateMotion dur="2.4s" repeatCount="indefinite" rotate="auto">
                  <mpath href={`#${pathId}`} />
                </animateMotion>
              </circle>
            ) : null}

            {/* Tenants */}
            {zenohosp.tenants.map((t) => {
              const p = tenantPos[t.id];
              return (
                <g
                  key={t.id}
                  className={styles.tenant}
                  data-tenant={t.id}
                  data-active={t.id === tenant}
                >
                  <rect
                    x={p.x - NODE_W / 2}
                    y={p.y - NODE_H / 2}
                    width={NODE_W}
                    height={NODE_H}
                    rx={10}
                  />
                  <text x={p.x} y={p.y - 4} textAnchor="middle" className={styles.nodeTitle}>
                    {t.label}
                  </text>
                  <text x={p.x} y={p.y + 14} textAnchor="middle" className={styles.nodeSub}>
                    hospital
                  </text>
                </g>
              );
            })}

            {/* Gateway */}
            <g className={styles.gateway}>
              <rect x={gateway.x - 70} y={gateway.y - 46} width={140} height={92} rx={14} />
              <text
                x={gateway.x}
                y={gateway.y - 6}
                textAnchor="middle"
                className={styles.nodeTitle}
              >
                Gateway
              </text>
              <text x={gateway.x} y={gateway.y + 14} textAnchor="middle" className={styles.nodeSub}>
                tenant context
              </text>
            </g>

            {/* Modules */}
            {zenohosp.modules.map((m) => {
              const p = modulePos.get(m.id);
              if (!p) return null;
              return (
                <g
                  key={m.id}
                  className={styles.module}
                  data-active={m.id === moduleId}
                  onClick={() => select(m.id)}
                >
                  <rect
                    x={p.x - NODE_W / 2}
                    y={p.y - NODE_H / 2}
                    width={NODE_W}
                    height={NODE_H}
                    rx={10}
                  />
                  <text x={p.x} y={p.y + 5} textAnchor="middle" className={styles.nodeTitle}>
                    {m.name}
                  </text>
                </g>
              );
            })}

            {/* Data layer, partitioned per tenant */}
            <text x={480} y={dbY - 44} className={styles.layerLabel}>
              data layer · tenant-scoped
            </text>
            {zenohosp.tenants.map((t) => {
              const x = partitionX[t.id];
              const isActive = t.id === tenant;
              return (
                <g
                  key={t.id}
                  className={styles.partition}
                  data-tenant={t.id}
                  data-active={isActive}
                >
                  <rect x={x - 70} y={dbY - 24} width={140} height={64} rx={10} />
                  <text x={x} y={dbY + 4} textAnchor="middle" className={styles.nodeTitle}>
                    {t.label} data
                  </text>
                  <text x={x} y={dbY + 22} textAnchor="middle" className={styles.nodeSub}>
                    {isActive ? 'read · write' : 'isolated'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <aside className={styles.panel} aria-labelledby="zh-panel-title">
          <p className={styles.panelKicker}>module</p>
          <h3 id="zh-panel-title" className={styles.panelTitle}>
            {active?.name}
          </h3>
          <p className={styles.panelBody}>{active?.summary}</p>

          <p className={styles.trace} aria-live="polite">
            <span className={styles.traceKey}>trace</span>{' '}
            {tenantLabel.toLowerCase().replace(' ', '-')} → gateway → {active?.id} → data[{tenant}]
          </p>
          <p className={styles.isolation}>{zenohosp.isolationNote}</p>

          <div className={styles.modulePicker}>
            <div className={styles.pickerHead}>
              <p className={styles.panelKicker} id="zh-modules">
                inspect a module
              </p>
              {animate ? (
                <button
                  type="button"
                  className={styles.tourToggle}
                  aria-pressed={!tourOn}
                  onClick={() => setTourOn((on) => !on)}
                >
                  {tourOn ? 'Pause tour' : 'Play tour'}
                </button>
              ) : null}
            </div>
            <div
              className={styles.moduleGrid}
              role="group"
              aria-labelledby="zh-modules"
              data-running={running}
            >
              {zenohosp.modules.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={styles.moduleButton}
                  aria-pressed={m.id === moduleId}
                  onClick={() => select(m.id)}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
