import { achievements, certifications } from '@/content/achievements';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { clusters, practices, skills } from '@/content/skills';
import { zenohosp } from '@/content/zenohosp';
import { formatRange } from '@/lib/format';
import styles from './RecruiterView.module.css';

/** 30-second view: one clean column, no motion, no heavy chunks. */
export function RecruiterView() {
  return (
    <main id="recruiter-main" className={styles.page} tabIndex={-1}>
      <header className={styles.header}>
        <p className={styles.badge}>Recruiter Mode</p>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.role}>{profile.roles.join(' · ')}</p>
        <p className={styles.summary}>{profile.summary}</p>
        <p className={styles.contactRow}>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.links.linkedin.href} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {profile.links.github.map((g) => (
            <a key={g.href} href={g.href} target="_blank" rel="noreferrer">
              GitHub/{g.label}
            </a>
          ))}
          <a
            href={profile.resume.href}
            download={profile.resume.fileName}
            className={styles.download}
          >
            Download résumé (PDF)
          </a>
        </p>
      </header>

      <section id="r-experience" aria-labelledby="r-exp-h" className={styles.block}>
        <h2 id="r-exp-h">Experience</h2>
        {experience.map((r) => (
          <article key={r.id} className={styles.item}>
            <div className={styles.itemHead}>
              <h3>
                {r.title} — {r.companyLegal ?? r.company}
              </h3>
              <p>
                {formatRange(r.start, r.end)} · {r.location}
              </p>
            </div>
            {r.badge ? <p className={styles.award}>★ {r.badge}</p> : null}
            <ul>
              {r.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section id="r-systems" aria-labelledby="r-proj-h" className={styles.block}>
        <h2 id="r-proj-h">Projects</h2>
        <article className={styles.item}>
          <div className={styles.itemHead}>
            <h3>ZenoHosp — {zenohosp.tagline}</h3>
            <p>{zenohosp.stack.join(' · ')}</p>
          </div>
          <ul>
            <li>Live in 3+ hospitals serving 5,000+ patients.</li>
            <li>
              Multi-tenant architecture across 9 modules —{' '}
              {zenohosp.modules.map((m) => m.name).join(', ')}.
            </li>
          </ul>
        </article>
        {projects.map((p) => (
          <article key={p.id} className={styles.item}>
            <div className={styles.itemHead}>
              <h3>
                {p.name} — {p.tagline}
              </h3>
              <p>
                {p.period ? `${p.period} · ` : ''}
                {p.stack.join(', ')}
              </p>
            </div>
            <ul>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section id="r-skills" aria-labelledby="r-skills-h" className={styles.block}>
        <h2 id="r-skills-h">Skills</h2>
        <dl className={styles.skills}>
          {clusters.map((c) => (
            <div key={c.id}>
              <dt>{c.label}</dt>
              <dd>
                {skills
                  .filter((s) => s.cluster === c.id)
                  .map((s) => s.label)
                  .join(', ')}
              </dd>
            </div>
          ))}
          {Object.entries(practices).map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="r-education" aria-labelledby="r-edu-h" className={styles.block}>
        <h2 id="r-edu-h">Education</h2>
        <article className={styles.item}>
          <div className={styles.itemHead}>
            <h3>
              {profile.education.school} — {profile.education.degree}
            </h3>
            <p>
              {profile.education.period} · {profile.education.grade}
            </p>
          </div>
          <p className={styles.muted}>Coursework: {profile.education.coursework.join(', ')}</p>
        </article>
      </section>

      <section id="r-achievements" aria-labelledby="r-ach-h" className={styles.block}>
        <h2 id="r-ach-h">Achievements &amp; certifications</h2>
        <ul className={styles.columns}>
          {achievements.map((a) => (
            <li key={a.id}>
              {a.title}: {a.detail}
            </li>
          ))}
        </ul>
        <ul className={styles.columns}>
          {certifications.map((c) => (
            <li key={c.title}>
              {c.title}
              {c.issuer ? ` (${c.issuer})` : ''}
            </li>
          ))}
        </ul>
      </section>

      <section id="r-contact" aria-labelledby="r-contact-h" className={styles.block}>
        <h2 id="r-contact-h">Contact</h2>
        <p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a> · {profile.location}
        </p>
      </section>
    </main>
  );
}
