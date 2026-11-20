'use client';

import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';
import styles from './Hero.module.css';

export function RoleCycler({ roles }: { roles: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();
  const { recruiter } = usePrefs();
  const still = reduced || recruiter;

  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(id);
  }, [still, roles.length]);

  const longest = roles.reduce((a, b) => (b.length > a.length ? b : a), '');

  return (
    <span className={styles.roles}>
      <span className="visually-hidden">{roles.join(' · ')}</span>
      <span className={styles.roleWindow} aria-hidden="true">
        {/* Invisible ghost of the longest role reserves the width — no clipping, no CLS */}
        <span className={styles.roleGhost}>{longest}</span>
        <LazyMotion features={domAnimation} strict>
          <AnimatePresence initial={false}>
            <m.span
              key={roles[index]}
              className={styles.role}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {roles[index]}
            </m.span>
          </AnimatePresence>
        </LazyMotion>
      </span>
    </span>
  );
}
