'use client';

import { useEffect } from 'react';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';

/** Lenis smooth scrolling — loaded lazily, off for reduced motion and Recruiter Mode. */
export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();
  const { recruiter } = usePrefs();

  useEffect(() => {
    if (reduced || recruiter) return;
    let destroyed = false;
    let lenis: { destroy: () => void } | null = null;

    import('lenis').then(({ default: Lenis }) => {
      if (destroyed) return;
      lenis = new Lenis({
        autoRaf: true,
        anchors: { offset: -64 },
        lerp: 0.12,
        prevent: (node) => node.closest('dialog, [cmdk-root], [data-lenis-prevent]') !== null,
      });
    });

    return () => {
      destroyed = true;
      lenis?.destroy();
    };
  }, [reduced, recruiter]);

  return null;
}
