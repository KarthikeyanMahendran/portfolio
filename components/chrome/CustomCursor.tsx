'use client';

import { useEffect, useRef } from 'react';
import { useIsDesktopPointer, usePrefersReducedMotion } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';
import styles from './CustomCursor.module.css';

const INTERACTIVE =
  'a, button, [role="button"], [role="tab"], [role="switch"], input, textarea, select, label, [data-cursor]';

/** Dot + trailing ring. Desktop pointers only; off for reduced motion and Recruiter Mode. */
export function CustomCursor() {
  const desktop = useIsDesktopPointer();
  const reduced = usePrefersReducedMotion();
  const { recruiter } = usePrefs();
  const enabled = desktop && !reduced && !recruiter;
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.dataset.cursor = 'custom';
    const target = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      ring.current?.toggleAttribute('data-active', Boolean(hit));
      dot.current?.toggleAttribute('data-hidden', false);
    };
    const onLeave = () => dot.current?.toggleAttribute('data-hidden', true);
    const onDown = () => ring.current?.toggleAttribute('data-pressed', true);
    const onUp = () => ring.current?.toggleAttribute('data-pressed', false);

    const tick = () => {
      trail.x += (target.x - trail.x) * 0.2;
      trail.y += (target.y - trail.y) * 0.2;
      dot.current?.style.setProperty('translate', `${target.x}px ${target.y}px`);
      ring.current?.style.setProperty('translate', `${trail.x}px ${trail.y}px`);
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    raf = requestAnimationFrame(tick);
    return () => {
      delete root.dataset.cursor;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className={styles.layer} aria-hidden="true">
      <div ref={ring} className={styles.ring} />
      <div ref={dot} className={styles.dot} data-hidden="" />
    </div>
  );
}
