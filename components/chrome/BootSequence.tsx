'use client';

import { useEffect, useRef, useState } from 'react';
import { storageKeys } from '@/content/site';
import { emit } from '@/lib/events';
import styles from './BootSequence.module.css';

const LINES = [
  'mounting karthikeyan.os',
  'loading 3 hospitals · 5,000+ patients',
  'connecting kafka broker',
  'ready',
] as const;

const LINE_MS = 260;
const HOLD_MS = 360;
const FADE_MS = 420; // total ≈ 4 × 260 + 360 + 420 = 1.82s

/**
 * First-visit boot log. Server-rendered so it covers the page from the first frame;
 * hidden by CSS when <html data-boot="done"> (set pre-paint for return visits,
 * reduced motion and Recruiter Mode). A CSS timeout hides it even without JS.
 */
export function BootSequence() {
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const finished = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.boot !== 'pending') return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      timers.forEach(clearTimeout);
      setLeaving(true);
      try {
        sessionStorage.setItem(storageKeys.booted, '1');
      } catch {
        /* ignore */
      }
      timers.push(
        setTimeout(() => {
          root.dataset.boot = 'done';
          window.dispatchEvent(new Event('kos:boot-done'));
          emit('system.boot', 'ready');
        }, FADE_MS),
      );
    };

    LINES.forEach((_, i) => timers.push(setTimeout(() => setShown(i + 1), (i + 1) * LINE_MS)));
    timers.push(setTimeout(finish, LINES.length * LINE_MS + HOLD_MS));

    const skip = () => finish();
    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('wheel', skip, { once: true, passive: true });
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('wheel', skip);
    };
  }, []);

  return (
    <div className={styles.boot} data-leaving={leaving} aria-hidden="true">
      <div className={styles.terminal}>
        <p className={styles.prompt}>karthikeyan@os:~$ boot</p>
        <ol className={styles.log} role="list">
          {LINES.map((line, i) => (
            <li key={line} className={styles.line} data-visible={i < shown}>
              <span className={styles.ok}>[ok]</span> {line}
            </li>
          ))}
        </ol>
        <p className={styles.hint}>press any key to skip</p>
      </div>
    </div>
  );
}
