'use client';

import { useEffect, useRef } from 'react';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#ABCDEFKMNRSTXZ0123456789';

/**
 * Renders the final text on the server (good for SEO + LCP) and, on the client,
 * re-assembles it from scattered glyphs once. Screen readers always get the real text.
 */
export function ScrambleText({
  text,
  className,
  duration = 900,
  delay = 0,
}: {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      root.dataset.recruiter === 'true'
    ) {
      return;
    }

    const chars = [...text];
    // Each character resolves at its own time, left-to-right with jitter.
    const settleAt = chars.map(
      (_, i) => (i / chars.length) * duration * 0.7 + Math.random() * duration * 0.3,
    );
    let raf = 0;
    let start = 0;

    const frame = (now: number) => {
      if (!start) start = now;
      const t = now - start - delay;
      let out = '';
      let done = true;
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i] ?? '';
        const at = settleAt[i] ?? 0;
        if (c === ' ' || t >= at) {
          out += c;
        } else {
          done = false;
          out +=
            t < 0 && Math.random() > 0.5
              ? ' '
              : (GLYPHS[(Math.random() * GLYPHS.length) | 0] ?? '');
        }
      }
      el.textContent = out;
      if (!done) raf = requestAnimationFrame(frame);
    };

    const run = () => {
      raf = requestAnimationFrame(frame);
    };
    // Wait for the boot sequence to hand over before assembling.
    if (root.dataset.boot === 'pending')
      window.addEventListener('kos:boot-done', run, { once: true });
    else run();

    return () => {
      window.removeEventListener('kos:boot-done', run);
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, duration, delay]);

  return (
    <span className={className}>
      <span className="visually-hidden">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
