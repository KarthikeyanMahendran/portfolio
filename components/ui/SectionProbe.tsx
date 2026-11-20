'use client';

import { useEffect, useRef } from 'react';
import { emitOnce } from '@/lib/events';

/** Emits `section.viewed` to the event stream the first time its section scrolls into view. */
export function SectionProbe({ sectionId }: { sectionId: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.closest('section');
    if (!section || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        emitOnce('section.viewed', sectionId);
      },
      { threshold: 0.15 },
    );
    io.observe(section);
    return () => io.disconnect();
  }, [sectionId]);

  return <span ref={ref} hidden />;
}
