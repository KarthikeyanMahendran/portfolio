import { projects } from '@/content/projects';
import { ChipList } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import { StatusPill } from '@/components/ui/StatusPill';
import { LazyLive } from './LazyLive';
import { ShowcaseActions } from './ShowcaseActions';
import styles from './Systems.module.css';

export function Systems() {
  return (
    <Section
      id="systems"
      title="Services"
      lede="Products I’ve built, running in their own UI. Each one is a live simulation with demo data. Inspect any of them for the architecture, metrics and code."
    >
      <ol className={styles.list} role="list">
        {projects.map((p, i) => (
          <li key={p.id} className={styles.row} data-flip={i % 2 === 1}>
            <article className={styles.info} aria-labelledby={`svc-${p.id}`}>
              <p className={styles.meta}>
                <span>
                  svc/{p.id} · {String(i + 1).padStart(2, '0')}
                </span>
                <StatusPill status={p.status} label={p.statusLabel} />
              </p>
              <h3 id={`svc-${p.id}`} className={styles.title}>
                {p.name}
                <span className={styles.tagline}>{p.tagline}</span>
              </h3>
              <p className={styles.summary}>{p.summary}</p>
              <dl className={styles.metrics}>
                {p.metrics.slice(0, 4).map((m) => (
                  <div key={m.label} data-text={!/^[\d,+.\s]+$/.test(m.value)}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
              <ChipList items={p.stack} label={`${p.name} stack`} />
              <div className={styles.actions}>
                <ShowcaseActions id={p.id} name={p.name} />
              </div>
            </article>
            <LazyLive id={p.id} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
