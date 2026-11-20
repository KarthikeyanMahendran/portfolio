'use client';

import { useEffect, useRef, useState } from 'react';
import { emitOnce } from '@/lib/events';

/**
 * Emits `section.viewed` the first time its section scrolls into view, and reports a real
 * measurement: time from entering the viewport to the next painted frame in this browser.
 */
export function SectionProbe({ sectionId, className }: { sectionId: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [latency, setLatency] = useState<number | null>(null);

  useEffect(() => {
    const section = ref.current?.closest('section');
    if (!section || !('IntersectionObserver' in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        emitOnce('section.viewed', sectionId);
        const t0 = performance.now();
        raf = requestAnimationFrame(() => {
          raf = requestAnimationFrame(() =>
            setLatency(Math.max(1, Math.round(performance.now() - t0))),
          );
        });
      },
      { threshold: 0.15 },
    );
    io.observe(section);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [sectionId]);

  return (
    <span
      ref={ref}
      className={className}
      title="Time from this section entering the viewport to the next painted frame, measured in your browser"
    >
      {latency === null ? '— ms' : `${latency} ms`}
    </span>
  );
}
