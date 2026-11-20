'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { Project } from '@/content/types';
import { useUi } from '@/components/providers/UiProvider';
import { Button } from '@/components/ui/Button';
import { ChipList } from '@/components/ui/Chip';
import { StatusPill } from '@/components/ui/StatusPill';
import { useInView } from '@/lib/hooks';
import styles from './ServiceCard.module.css';

const OutbreakRadar = dynamic(() => import('./demos/OutbreakRadar'), {
  ssr: false,
  loading: () => <div className={styles.demoPlaceholder} aria-hidden="true" />,
});

const MAX_TILT = 3; // degrees

export function ServiceCard({ project }: { project: Project }) {
  const { openProject } = useUi();
  const card = useRef<HTMLElement>(null);
  const [demoRef, demoVisible] = useInView<HTMLDivElement>({ rootMargin: '200px' });
  const tilt = project.size !== 'lg';

  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    const el = card.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    if (tilt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--tilt-x', `${((y / r.height - 0.5) * -2 * MAX_TILT).toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${((x / r.width - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
    }
  };
  const onLeave = () => {
    card.current?.style.setProperty('--tilt-x', '0deg');
    card.current?.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <article
      ref={card}
      className={styles.card}
      data-size={project.size}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-labelledby={`svc-${project.id}`}
    >
      <div className={styles.glow} aria-hidden="true" />
      <header className={styles.head}>
        <p className={styles.meta}>
          <span>svc/{project.id}</span>
          <StatusPill status={project.status} label={project.statusLabel} />
        </p>
        <h3 id={`svc-${project.id}`} className={styles.title}>
          {project.name}
          <span className={styles.tagline}> — {project.tagline}</span>
        </h3>
        <p className={styles.summary}>{project.summary}</p>
      </header>

      {project.size === 'lg' ? (
        <div ref={demoRef} className={styles.demo}>
          {demoVisible ? (
            <OutbreakRadar compact />
          ) : (
            <div className={styles.demoPlaceholder} aria-hidden="true" />
          )}
        </div>
      ) : null}

      {project.metrics.length > 0 ? (
        <dl className={styles.metrics}>
          {project.metrics.slice(0, project.size === 'lg' ? 4 : 2).map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <footer className={styles.foot}>
        <ChipList items={project.stack} label={`${project.name} stack`} />
        <div className={styles.actions}>
          {project.size !== 'lg' ? (
            <Button size="sm" variant="ghost" onClick={() => openProject(project.id, 'demo')}>
              Try demo
            </Button>
          ) : null}
          <Button size="sm" onClick={() => openProject(project.id)} aria-haspopup="dialog">
            Inspect <span className="visually-hidden">{project.name}</span>
            <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </footer>
    </article>
  );
}
