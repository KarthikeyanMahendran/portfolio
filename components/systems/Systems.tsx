import { projects } from '@/content/projects';
import { Section } from '@/components/ui/Section';
import { ServiceCard } from './ServiceCard';
import styles from './Systems.module.css';

export function Systems() {
  return (
    <Section
      id="systems"
      title="Services"
      lede="Things I’ve built and shipped. Inspect any service for its architecture, metrics and a live demo."
    >
      <ul className={styles.bento} role="list">
        {projects.map((p) => (
          <li key={p.id} className={styles.cell} data-size={p.size}>
            <ServiceCard project={p} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
