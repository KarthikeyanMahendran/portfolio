'use client';

import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import type { ReactNode, RefObject } from 'react';
import type { FloatNote } from './useSim';
import styles from './Showcase.module.css';

interface ShowcaseProps<N extends FloatNote> {
  /** Theme hook for glow + frame width: 'medcord' | 'influenzo' | 'examgenius' */
  product: string;
  stageRef: RefObject<HTMLElement | null>;
  still: boolean;
  running: boolean;
  playing: boolean;
  onTogglePlaying: () => void;
  /** The recreated app UI (decorative — the caption describes it). */
  window: ReactNode;
  notes: readonly N[];
  renderNote: (note: N) => ReactNode;
  slotClassName: (slot: number) => string | undefined;
  pins?: ReactNode;
  badge: string;
  caption: ReactNode;
}

/**
 * Shared stage for product simulations: ambient glow, a frame that settles from a
 * 3D tilt as it scrolls in, floating notifications that drift around it, and a caption.
 */
export function Showcase<N extends FloatNote>({
  product,
  stageRef,
  still,
  running,
  playing,
  onTogglePlaying,
  window,
  notes,
  renderNote,
  slotClassName,
  pins,
  badge,
  caption,
}: ShowcaseProps<N>) {
  return (
    <LazyMotion features={domAnimation} strict>
      <figure
        ref={stageRef as RefObject<HTMLElement>}
        className={styles.stage}
        data-product={product}
        data-still={still}
      >
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.frame}>
          <div className={styles.window} aria-hidden="true">
            {window}
          </div>
          <div className={styles.floats} aria-hidden="true">
            {pins}
            <AnimatePresence>
              {notes.map((n) => (
                <m.div
                  key={n.id}
                  className={`${styles.slot} ${slotClassName(n.slot) ?? ''}`}
                  initial={still ? false : { opacity: 0, scale: 0.85, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{
                    opacity: 0,
                    scale: 0.92,
                    filter: 'blur(4px)',
                    transition: { duration: 0.3 },
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <div className={styles.drift} data-slot={n.slot}>
                    {renderNote(n)}
                  </div>
                </m.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <figcaption className={styles.caption}>
          <span className={styles.badge}>{badge}</span>
          <span>{caption}</span>
          {!still ? (
            <button
              type="button"
              className={styles.control}
              onClick={onTogglePlaying}
              aria-pressed={!playing}
            >
              {playing ? 'Pause' : 'Resume'} simulation
              <span className="visually-hidden">{running ? ' (running)' : ' (paused)'}</span>
            </button>
          ) : null}
        </figcaption>
      </figure>
    </LazyMotion>
  );
}
