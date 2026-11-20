'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { onIdle, useMediaQuery, usePrefersReducedMotion } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';
import { HeroGraph2D } from './HeroGraph2D';
import styles from './Hero.module.css';

const HeroGraph3D = dynamic(() => import('./HeroGraph3D'), {
  ssr: false,
  loading: () => <HeroGraph2D animated={false} />,
});

function supportsWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Desktop + motion allowed → lazy WebGL graph (loaded on idle).
 * Mobile, reduced motion or no WebGL → the lightweight SVG version.
 */
export function HeroVisual() {
  const reduced = usePrefersReducedMotion();
  const desktop = useMediaQuery('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  const { recruiter } = usePrefs();
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    if (reduced || !desktop || recruiter || !supportsWebGL()) {
      setUse3D(false);
      return;
    }
    return onIdle(() => setUse3D(true), 1200);
  }, [reduced, desktop, recruiter]);

  return (
    <div className={styles.visual}>
      {use3D ? <HeroGraph3D /> : <HeroGraph2D animated={!reduced && !recruiter} />}
    </div>
  );
}
