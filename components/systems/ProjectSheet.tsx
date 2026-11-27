'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { useUi } from '@/components/providers/UiProvider';
import type { SheetTab } from '@/components/providers/UiProvider';
import { getProject } from '@/content/projects';
import { profile } from '@/content/profile';
import type { DemoKind } from '@/content/types';
import { ChipList } from '@/components/ui/Chip';
import { Diagram } from '@/components/ui/Diagram';
import { StatusPill } from '@/components/ui/StatusPill';
import { Tabs } from '@/components/ui/Tabs';
import { emit } from '@/lib/events';
import styles from './ProjectSheet.module.css';

const loading = () => <div className={styles.loading}>loading…</div>;
const demos: Record<DemoKind, ComponentType> = {
  'outbreak-radar': dynamic(() => import('./demos/OutbreakRadar'), { ssr: false, loading }),
  'influenzo-map': dynamic(() => import('./demos/InfluenzoMap'), { ssr: false, loading }),
  'exam-genius': dynamic(() => import('./demos/ExamGenius'), { ssr: false, loading }),
};

const TABS: readonly { id: SheetTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'demo', label: 'Try it' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'metrics', label: 'Metrics' },
  { id: 'code', label: 'Code' },
];

/** Full-screen inspector built on native <dialog> (focus trap, Esc, inert page for free). */
export default function ProjectSheet() {
  const { sheet, closeProject } = useUi();
  const dialog = useRef<HTMLDialogElement>(null);
  const project = sheet ? getProject(sheet.projectId) : undefined;
  const [tab, setTab] = useState<SheetTab>(sheet?.tab ?? 'overview');

  useEffect(() => {
    if (sheet) setTab(sheet.tab);
  }, [sheet]);

  useEffect(() => {
    const d = dialog.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.classList.add('lenis-stopped');
    return () => document.documentElement.classList.remove('lenis-stopped');
  }, []);

  if (!project) return null;
  const Demo = demos[project.demo.kind];

  const changeTab = (t: SheetTab) => {
    setTab(t);
    emit('inspect.tab', `${project.id}/${t}`);
  };

  return (
    <dialog
      ref={dialog}
      className={styles.sheet}
      aria-labelledby="sheet-title"
      onClose={closeProject}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
      data-lenis-prevent
    >
      <div className={styles.frame}>
        <header className={styles.head}>
          <div className={styles.titleRow}>
            <p className={styles.kicker}>
              <StatusPill status={project.status} label={project.statusLabel} />
            </p>
            <h2 id="sheet-title" className={styles.title}>
              {project.name} <span className={styles.tagline}>— {project.tagline}</span>
            </h2>
          </div>
          <form method="dialog">
            <button className={styles.close} aria-label="Close inspector" autoFocus>
              <span aria-hidden="true">esc</span>
            </button>
          </form>
        </header>

        <Tabs tabs={TABS} value={tab} onChange={changeTab} label={`${project.name} details`}>
          {tab === 'overview' ? (
            <div className={styles.overview}>
              <p className={styles.lead}>{project.summary}</p>
              <dl className={styles.facts}>
                <div>
                  <dt>role</dt>
                  <dd>{project.role}</dd>
                </div>
                {project.period ? (
                  <div>
                    <dt>when</dt>
                    <dd>{project.period}</dd>
                  </div>
                ) : null}
                <div>
                  <dt>status</dt>
                  <dd>{project.statusLabel}</dd>
                </div>
              </dl>
              <h3 className={styles.h3}>Changelog</h3>
              <ul className={styles.highlights} role="list">
                {project.highlights.map((h) => (
                  <li key={h}>
                    <span aria-hidden="true">+</span>
                    {h}
                  </li>
                ))}
              </ul>
              <ChipList items={project.stack} label="Stack" />
            </div>
          ) : null}

          {tab === 'demo' ? (
            <div className={styles.demo}>
              <p className={styles.lead}>{project.demo.blurb}</p>
              <Demo />
            </div>
          ) : null}

          {tab === 'architecture' ? (
            <Diagram data={project.architecture} title={project.id} />
          ) : null}

          {tab === 'metrics' ? (
            <dl className={styles.metricGrid}>
              {project.metrics.map((m) => (
                <div key={m.label} className={styles.metric}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                  {m.note ? <p className={styles.note}>{m.note}</p> : null}
                </div>
              ))}
            </dl>
          ) : null}

          {tab === 'code' ? (
            <div className={styles.code}>
              {project.live || project.repo ? (
                <ul className={styles.repoList} role="list">
                  {project.live ? (
                    <li>
                      <a
                        href={project.live.href}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.repo}
                      >
                        <span>Live · {project.live.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ) : null}
                  {project.repo ? (
                    <li>
                      <a
                        href={project.repo.href}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.repo}
                      >
                        <span>GitHub · {project.repo.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ) : null}
                </ul>
              ) : (
                <p className={styles.lead}>
                  The repository link for {project.name} isn’t public yet.
                </p>
              )}
              <p className={styles.h3}>More on GitHub</p>
              <ul className={styles.repoList} role="list">
                {profile.links.github.map((g) => (
                  <li key={g.href}>
                    <a href={g.href} target="_blank" rel="noreferrer" className={styles.repo}>
                      <span>github.com/{g.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Tabs>
      </div>
    </dialog>
  );
}
