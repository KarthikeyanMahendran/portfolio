'use client';

import { useEffect, useRef } from 'react';
import styles from './DeployHistory.module.css';

/** The git-log rail. Draws itself with scroll (GSAP ScrollTrigger, loaded lazily). */
export function TimelineLine() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = path.current;
    const host = svg.current?.parentElement;
    if (!el || !host) return;
    const root = document.documentElement;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      root.dataset.recruiter === 'true'
    ) {
      return;
    }

    let cleanup = () => {};
    let cancelled = false;
    el.setAttribute('data-armed', 'true');

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const tween = gsap.fromTo(
          el,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: { trigger: host, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
          },
        );
        cleanup = () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
    );

    return () => {
      cancelled = true;
      cleanup();
      el.removeAttribute('data-armed');
    };
  }, []);

  return (
    <svg
      ref={svg}
      className={styles.rail}
      viewBox="0 0 2 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path className={styles.railBase} d="M1 0 V100" />
      <path ref={path} className={styles.railDraw} d="M1 0 V100" pathLength={1} />
    </svg>
  );
}
