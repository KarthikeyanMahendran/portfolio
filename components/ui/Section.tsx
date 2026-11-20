import type { ReactNode } from 'react';
import { getSection } from '@/content/site';
import type { SectionId } from '@/content/site';
import { StatusPill } from './StatusPill';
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

/** A section rendered as a "service": status pill, version tag and a live latency probe. */
export function Section({ id, title, lede, children, bare, width = 'default' }: SectionProps) {
  const meta = getSection(id);
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section} data-width={width}>
      <div className={styles.inner}>
        <header className={bare ? 'visually-hidden' : styles.header}>
          <div className={styles.meta}>
            <span className={styles.service}>{meta.service}</span>
            <StatusPill status="operational" />
            <span className={styles.version}>{meta.version}</span>
            <SectionProbe sectionId={id} className={styles.latency} />
          </div>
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
