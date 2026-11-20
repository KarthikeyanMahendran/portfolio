export type ServiceStatus = 'operational' | 'in-progress' | 'shipped';

export interface Link {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  firstName: string;
  handle: string;
  roles: readonly string[];
  summary: string;
  location: string;
  email: string;
  links: {
    linkedin: Link;
    github: readonly Link[];
  };
  resume: { href: string; fileName: string };
  /** ISO date the ZenoHosp work began — drives the hero uptime counter. */
  buildingSince: string;
  /** Optional avatar, e.g. '/avatar.jpg' in /public. null hides the slot in the hero. */
  avatar: string | null;
  education: {
    school: string;
    degree: string;
    grade: string;
    period: string;
    location: string;
    coursework: readonly string[];
  };
}

export interface Metric {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface Role {
  id: string;
  company: string;
  companyLegal?: string;
  title: string;
  location: string;
  start: string;
  end: string | null;
  branch: string;
  bullets: readonly string[];
  badge?: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  kind?: 'client' | 'service' | 'store' | 'infra' | 'job';
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

export interface Diagram {
  width: number;
  height: number;
  nodes: readonly DiagramNode[];
  edges: readonly DiagramEdge[];
  description: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
  note?: string;
}

export type DemoKind = 'outbreak-radar' | 'influenzo-map' | 'exam-genius';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  status: ServiceStatus;
  statusLabel: string;
  /** null hides the field (used for TODO placeholders). */
  period: string | null;
  role: string;
  stack: readonly string[];
  summary: string;
  highlights: readonly string[];
  metrics: readonly ProjectMetric[];
  architecture: Diagram;
  demo: { kind: DemoKind; title: string; blurb: string };
  repo: Link | null;
  size: 'lg' | 'md';
}

export type SkillClusterId = 'languages' | 'frameworks' | 'data' | 'ai' | 'cloud';

export interface SkillCluster {
  id: SkillClusterId;
  label: string;
}

/** Ids of roles and projects a skill is used in (see `entities` in skills.ts). */
export type EntityId = 'zenohosp' | 'optisol' | 'aicte' | 'medcord' | 'influenzo' | 'examgenius';

export interface Skill {
  id: string;
  label: string;
  cluster: SkillClusterId;
  usedIn: readonly EntityId[];
  core?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  kind: 'finalist' | 'badge' | 'milestone' | 'community';
}
