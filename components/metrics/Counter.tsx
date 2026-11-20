'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from '@/lib/hooks';
import styles from './MetricsBar.module.css';

const fmt = new Intl.NumberFormat('en-IN');

/**
 * Counts up once when scrolled into view. The final value is rendered on the server and
 * kept as an invisible ghost underneath, so the width never shifts (CLS-safe).
 */
export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.6 });
  const [display, setDisplay] = useState<number>(value);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const root = document.documentElement;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      root.dataset.recruiter === 'true'
    ) {
      return;
    }
    const duration = 1400;
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p); // ease-out-expo
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    setDisplay(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const final = `${fmt.format(value)}${suffix}`;
  return (
    <span ref={ref} className={styles.value}>
      <span className="visually-hidden">{final}</span>
      <span className={styles.ghost} aria-hidden="true">
        {final}
      </span>
      <span className={styles.live} aria-hidden="true">
        {fmt.format(display)}
        {suffix}
      </span>
    </span>
  );
}
