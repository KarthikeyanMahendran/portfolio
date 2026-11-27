import { Section } from '@/components/ui/Section';
import { SkillsExplorer } from './SkillsExplorer';

export function Skills() {
  return (
    <Section
      id="skills"
      title="Dependency graph"
      lede="My stack, resolved. Skills cluster by domain and point at the roles and projects that depend on them."
    >
      <SkillsExplorer />
    </Section>
  );
}
