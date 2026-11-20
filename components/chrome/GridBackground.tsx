'use client';

import { useEffect, useRef } from 'react';
import { useIsDesktopPointer } from '@/lib/hooks';
import styles from './GridBackground.module.css';

/** Faint grid that brightens in a radial mask around the cursor. */
export function GridBackground() {
  const lit = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktopPointer();

  useEffect(() => {
    if (!desktop) return;
    const el = lit.current;
    if (!el) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [desktop]);

  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.grid} />
      <div ref={lit} className={styles.lit} data-enabled={desktop} />
    </div>
  );
}
