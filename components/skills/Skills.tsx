import { practices } from '@/content/skills';
import { Section } from '@/components/ui/Section';
import { SkillsExplorer } from './SkillsExplorer';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section
      id="skills"
      title="Dependency graph"
      lede="My stack, resolved. Skills cluster by domain and point at the roles and projects that depend on them."
    >
      <SkillsExplorer />
      <dl className={styles.practices}>
        {Object.entries(practices).map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
