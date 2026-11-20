import { experience } from '@/content/experience';
import { Section } from '@/components/ui/Section';
import { formatRange, shortHash } from '@/lib/format';
import { TimelineLine } from './TimelineLine';
import styles from './DeployHistory.module.css';

export function DeployHistory() {
  return (
    <Section
      id="experience"
      title="Deployment history"
      lede="Every role, as a commit. Newest at HEAD."
    >
      <div className={styles.log}>
        <TimelineLine />
        <ol className={styles.commits} role="list">
          {experience.map((role, i) => (
            <li key={role.id} className={styles.commit}>
              <span className={styles.node} data-head={i === 0} aria-hidden="true" />
              <article className={styles.card} aria-labelledby={`role-${role.id}`}>
                <header className={styles.head}>
                  <p className={styles.refs}>
                    <span className={styles.hash}>commit {shortHash(role.id + role.start)}</span>
                    {i === 0 ? (
                      <span className={styles.ref} data-kind="head">
                        HEAD → {role.branch}
                      </span>
                    ) : (
                      <span className={styles.ref}>{role.branch}</span>
                    )}
                    {role.badge ? <span className={styles.badge}>★ {role.badge}</span> : null}
                  </p>
                  <h3 id={`role-${role.id}`} className={styles.title}>
                    {role.title}
                    <span className={styles.at}> @ {role.company}</span>
                  </h3>
                  <p className={styles.sub}>
                    <time>{formatRange(role.start, role.end)}</time>
                    <span aria-hidden="true"> · </span>
                    <span>{role.location}</span>
                    {role.companyLegal && role.companyLegal !== role.company ? (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>{role.companyLegal}</span>
                      </>
                    ) : null}
                  </p>
                </header>
                <ul className={styles.diff} role="list" aria-label="Changes">
                  {role.bullets.map((b) => (
                    <li key={b}>
                      <span className={styles.plus} aria-hidden="true">
                        +
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
