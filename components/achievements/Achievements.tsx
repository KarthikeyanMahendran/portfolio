import { achievements, certifications } from '@/content/achievements';
import { Section } from '@/components/ui/Section';
import styles from './Achievements.module.css';

const glyph: Record<(typeof achievements)[number]['kind'], string> = {
  finalist: '◆',
  badge: '◎',
  milestone: '▲',
  community: '●',
};

export function Achievements() {
  return (
    <Section
      id="achievements"
      title="Trophy shelf"
      lede="Competitions, milestones and certifications."
    >
      <ul className={styles.shelf} role="list" aria-label="Achievements">
        {achievements.map((a) => (
          <li key={a.id} className={styles.trophy} data-kind={a.kind}>
            <span className={styles.glyph} aria-hidden="true">
              {glyph[a.kind]}
            </span>
            <p className={styles.detail}>{a.detail}</p>
            <p className={styles.title}>{a.title}</p>
          </li>
        ))}
      </ul>

      <div className={styles.certs}>
        <h3 className={styles.certTitle}>Certifications</h3>
        <ul className={styles.certList} role="list">
          {certifications.map((c) => (
            <li key={c.title}>
              <span>{c.title}</span>
              {c.issuer ? <span className={styles.issuer}>{c.issuer}</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
