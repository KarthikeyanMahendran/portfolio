'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { clusters, entities, skills } from '@/content/skills';
import type { EntityId } from '@/content/types';
import { emit } from '@/lib/events';
import { useInView, usePrefersReducedMotion } from '@/lib/hooks';
import type { Filter } from './SkillGraph';
import styles from './Skills.module.css';

const SkillGraph = dynamic(() => import('./SkillGraph'), {
  ssr: false,
  loading: () => <div className={styles.canvasWrap} aria-hidden="true" />,
});

const skillById = new Map(skills.map((s) => [s.id, s]));

export function SkillsExplorer() {
  const [filter, setFilter] = useState<Filter>('all');
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: '300px' });
  const active = hover ?? pinned;

  const pick = (id: string) => {
    setPinned((p) => (p === id ? null : id));
    emit('skill.inspected', id.replace(/^e:/, ''));
  };

  const activeSkill = active && !active.startsWith('e:') ? skillById.get(active) : undefined;
  const activeEntity = active?.startsWith('e:') ? (active.slice(2) as EntityId) : undefined;
  const entitySkills = activeEntity ? skills.filter((s) => s.usedIn.includes(activeEntity)) : [];

  return (
    <div className={styles.explorer}>
      <div className={styles.filters} role="group" aria-label="Filter skills by cluster">
        {[{ id: 'all' as const, label: 'All' }, ...clusters].map((c) => (
          <button
            key={c.id}
            type="button"
            className={styles.filter}
            aria-pressed={filter === c.id}
            onClick={() => {
              setFilter(c.id);
              emit('skills.filter', c.id);
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <div ref={ref} className={styles.graph}>
          {inView ? (
            <SkillGraph
              active={active}
              filter={filter}
              onHover={setHover}
              onPick={pick}
              reduced={reduced}
            />
          ) : (
            <div className={styles.canvasWrap} aria-hidden="true" />
          )}
        </div>

        <aside className={styles.inspector} aria-live="polite" aria-atomic="true">
          {activeSkill ? (
            <>
              <p className={styles.kicker}>
                skill · {clusters.find((c) => c.id === activeSkill.cluster)?.label}
              </p>
              <p className={styles.inspectTitle}>{activeSkill.label}</p>
              {activeSkill.usedIn.length ? (
                <>
                  <p className={styles.kicker}>used in</p>
                  <ul className={styles.usedIn} role="list">
                    {activeSkill.usedIn.map((e) => (
                      <li key={e}>
                        <a href={entities[e].href}>{entities[e].label}</a>
                        <span>{entities[e].kind}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className={styles.muted}>
                  Listed in my technical skills; not tied to a specific role or project on my
                  résumé.
                </p>
              )}
            </>
          ) : activeEntity ? (
            <>
              <p className={styles.kicker}>{entities[activeEntity].kind}</p>
              <p className={styles.inspectTitle}>{entities[activeEntity].label}</p>
              <p className={styles.kicker}>depends on</p>
              <p className={styles.muted}>{entitySkills.map((s) => s.label).join(' · ')}</p>
            </>
          ) : (
            <>
              <p className={styles.kicker}>inspector</p>
              <p className={styles.muted}>
                Hover or focus a skill to see which roles and projects depend on it. Click to pin.
              </p>
            </>
          )}
        </aside>
      </div>

      <div className={styles.lists}>
        {clusters.map((c) => (
          <section
            key={c.id}
            className={styles.cluster}
            aria-labelledby={`cl-${c.id}`}
            data-dim={filter !== 'all' && filter !== c.id}
          >
            <h3 id={`cl-${c.id}`} className={styles.clusterTitle}>
              {c.label}
            </h3>
            <ul className={styles.chips} role="list">
              {skills
                .filter((s) => s.cluster === c.id)
                .map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      className={styles.chip}
                      data-core={Boolean(s.core)}
                      aria-pressed={pinned === s.id}
                      onMouseEnter={() => setHover(s.id)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(s.id)}
                      onBlur={() => setHover(null)}
                      onClick={() => pick(s.id)}
                    >
                      {s.label}
                    </button>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
