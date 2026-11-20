'use client';

import { useEffect, useRef } from 'react';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
/** How often an unresolved character swaps glyph (ms). Per-frame swapping reads as noise. */
const SWAP_MS = 70;

const randomLike = (c: string) => {
  const set = c === c.toUpperCase() ? UPPER : LOWER;
  return set[(Math.random() * set.length) | 0] ?? c;
};

/**
 * Renders the final text on the server (good for SEO + LCP) and, on the client, decodes it
 * once: letters lock in left-to-right while the rest cycle through same-case letters,
 * highlighted until they resolve. Screen readers always get the real text.
 */
export function ScrambleText({
  text,
  className,
  duration = 1600,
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
    // One span per character so unresolved letters can be styled
    el.textContent = '';
    const spans = chars.map((c) => {
      const s = document.createElement('span');
      s.textContent = c;
      if (c !== ' ') s.dataset.state = 'scramble';
      el.appendChild(s);
      return s;
    });

    // Steady left-to-right reveal with a little jitter
    const step = (duration * 0.8) / chars.length;
    const settleAt = chars.map((_, i) => i * step + Math.random() * step * 1.5);
    let raf = 0;
    let start = 0;
    let lastSwap = -Infinity;

    const frame = (now: number) => {
      if (!start) start = now;
      const t = now - start - delay;
      const swap = now - lastSwap >= SWAP_MS;
      if (swap) lastSwap = now;
      let done = true;
      chars.forEach((c, i) => {
        const span = spans[i];
        if (!span || c === ' ') return;
        if (t >= (settleAt[i] ?? 0)) {
          if (span.dataset.state !== 'done') {
            span.textContent = c;
            span.dataset.state = 'done';
          }
        } else {
          done = false;
          if (swap) span.textContent = randomLike(c);
        }
      });
      if (!done) raf = requestAnimationFrame(frame);
    };

    const run = () => {
      raf = requestAnimationFrame(frame);
    };
    // Wait for the boot sequence to hand over before decoding.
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
