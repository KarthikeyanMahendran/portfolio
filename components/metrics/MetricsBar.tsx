import { metrics } from '@/content/profile';
import { Section } from '@/components/ui/Section';
import { Counter } from './Counter';
import styles from './MetricsBar.module.css';

export function MetricsBar() {
  return (
    <Section id="metrics" title="Impact, in numbers" bare>
      <dl className={styles.grid}>
        {metrics.map((m) => (
          <div key={m.id} className={styles.cell}>
            <dt className={styles.label}>{m.label}</dt>
            <dd className={styles.metric}>
              <Counter value={m.value} suffix={m.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
