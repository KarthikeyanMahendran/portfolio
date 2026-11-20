import type { ReactNode } from 'react';
import type { SectionId } from '@/content/site';
import { SectionProbe } from './SectionProbe';
import styles from './Section.module.css';

interface SectionProps {
  id: SectionId;
  title: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
  /** Visually hide the heading (still announced) */
  bare?: boolean;
  width?: 'default' | 'narrow' | 'full';
}

/** A page section: heading, optional lede, and a probe that reports views to the event stream. */
export function Section({ id, title, lede, children, bare, width = 'default' }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section} data-width={width}>
      <div className={styles.inner}>
        <header className={bare ? 'visually-hidden' : styles.header}>
          <SectionProbe sectionId={id} />
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {lede ? <p className={styles.lede}>{lede}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
