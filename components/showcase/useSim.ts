'use client';

import { useEffect, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';

/**
 * Drives a deterministic simulation reducer while its stage is on screen.
 * Off-screen, reduced motion or Recruiter Mode → frozen snapshot.
 */
export function useSim<S>(initial: () => S, step: (s: S) => S, tickMs: number) {
  const [state, setState] = useState(initial);
  const [playing, setPlaying] = useState(true);
  const [ref, inView] = useInView<HTMLElement>({ once: false, threshold: 0.2 });
  const reduced = usePrefersReducedMotion();
  const { recruiter } = usePrefs();
  const still = reduced || recruiter;
  const running = playing && inView && !still;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setState(step), tickMs);
    return () => clearInterval(id);
  }, [running, step, tickMs]);

  return { state, ref, still, running, playing, togglePlaying: () => setPlaying((p) => !p) };
}

export interface FloatNote {
  id: number;
  slot: number;
}

/** Append a note, keeping the newest `max`; the slot rotates so cards land in new places. */
export function pushNote<N extends FloatNote>(
  notes: readonly N[],
  note: Omit<N, 'slot'>,
  max = 4,
): N[] {
  const slot = ((note.id % max) + max) % max;
  return [...notes, { ...note, slot } as N].slice(-max);
}
