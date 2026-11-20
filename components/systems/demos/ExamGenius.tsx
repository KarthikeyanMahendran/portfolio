'use client';

import 'katex/dist/katex.min.css';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { useId, useMemo, useState } from 'react';
import { emit } from '@/lib/events';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { mulberry32 } from './rng';
import { bank, pick, renderMath } from './examBank';
import styles from './ExamGenius.module.css';

export default function ExamGenius() {
  const [unit, setUnit] = useState<keyof typeof bank>('u1');
  const [seed, setSeed] = useState(1);
  const reduced = usePrefersReducedMotion();
  const name = useId();

  const paper = useMemo(() => {
    const rand = mulberry32(seed * 97 + unit.charCodeAt(1));
    const qs = bank[unit]?.questions ?? [];
    return {
      partA: pick(
        qs.filter((q) => q.marks === 2),
        3,
        rand,
      ).map((q) => ({ ...q, html: renderMath(q.text) })),
      partB: pick(
        qs.filter((q) => q.marks === 12),
        2,
        rand,
      ).map((q) => ({ ...q, html: renderMath(q.text) })),
    };
  }, [unit, seed]);

  const total = paper.partA.length * 2 + paper.partB.length * 12;
  const key = `${unit}-${seed}`;
  const anim = (i: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 10, filter: 'blur(4px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.4, delay: 0.1 + i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <span className={styles.badge}>demo data</span>
        <fieldset className={styles.units}>
          <legend className="visually-hidden">Unit</legend>
          {Object.entries(bank).map(([id, u]) => (
            <label key={id} className={styles.unit}>
              <input
                type="radio"
                name={name}
                checked={unit === id}
                onChange={() => {
                  setUnit(id);
                  emit('examgenius.unit', id);
                }}
              />
              <span>{u.title.split(' · ')[0]}</span>
            </label>
          ))}
        </fieldset>
        <button type="button" className={styles.generate} onClick={() => setSeed((s) => s + 1)}>
          ↻ regenerate
        </button>
      </div>

      <LazyMotion features={domAnimation} strict>
        <AnimatePresence mode="wait">
          <m.article
            key={key}
            className={styles.paper}
            aria-live="polite"
            exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
          >
            <m.header className={styles.paperHead} {...anim(0)}>
              <p className={styles.inst}>Internal Assessment · Sample paper (demo)</p>
              <h4 className={styles.paperTitle}>{bank[unit]?.title}</h4>
              <p className={styles.paperMeta}>
                <span>Time: 1 hr 30 min</span>
                <span>Max marks: {total}</span>
              </p>
            </m.header>

            <section className={styles.part}>
              <m.h5 className={styles.partTitle} {...anim(1)}>
                Part A — answer all ({paper.partA.length} × 2 = {paper.partA.length * 2})
              </m.h5>
              <ol className={styles.qs}>
                {paper.partA.map((q, i) => (
                  <m.li key={q.text} {...anim(2 + i)}>
                    <span dangerouslySetInnerHTML={{ __html: q.html }} />
                    <span className={styles.marks}>[2]</span>
                  </m.li>
                ))}
              </ol>
            </section>

            <section className={styles.part}>
              <m.h5 className={styles.partTitle} {...anim(5)}>
                Part B — answer all ({paper.partB.length} × 12 = {paper.partB.length * 12})
              </m.h5>
              <ol className={styles.qs} start={paper.partA.length + 1}>
                {paper.partB.map((q, i) => (
                  <m.li key={q.text} {...anim(6 + i)}>
                    <span dangerouslySetInnerHTML={{ __html: q.html }} />
                    <span className={styles.marks}>[12]</span>
                  </m.li>
                ))}
              </ol>
            </section>
          </m.article>
        </AnimatePresence>
      </LazyMotion>
    </div>
  );
}
