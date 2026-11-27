import type { EntityId, Skill, SkillCluster } from './types';

/** Mirrors the résumé's Technical Skills groups. */
export const clusters: readonly SkillCluster[] = [
  { id: 'languages', label: 'Languages' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'data', label: 'Data & Streaming' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'mlops', label: 'MLOps & Monitoring' },
];

/** Roles and projects a skill can point at. Labels only — details live elsewhere. */
export const entities: Record<EntityId, { label: string; kind: 'role' | 'project'; href: string }> =
  {
    zenohosp: { label: 'ZenoHosp', kind: 'role', href: '#zenohosp' },
    optisol: { label: 'Optisol', kind: 'role', href: '#experience' },
    aicte: { label: 'AICTE – Google Cloud', kind: 'role', href: '#experience' },
    medcord: { label: 'MedCord', kind: 'project', href: '#systems' },
    influenzo: { label: 'Influenzo', kind: 'project', href: '#systems' },
    examgenius: { label: 'ExamGenius', kind: 'project', href: '#systems' },
  };

/**
 * Every skill appears on the résumé — in Technical Skills or in a role/project line.
 * `usedIn` only links what the résumé states for that role or project.
 */
export const skills: readonly Skill[] = [
  // Languages
  { id: 'java', label: 'Java', cluster: 'languages', usedIn: ['medcord'], core: true },
  {
    id: 'typescript',
    label: 'TypeScript',
    cluster: 'languages',
    usedIn: ['medcord', 'examgenius'],
  },
  { id: 'csharp', label: 'C#', cluster: 'languages', usedIn: [] },
  { id: 'python', label: 'Python', cluster: 'languages', usedIn: [] },
  { id: 'cpp', label: 'C++', cluster: 'languages', usedIn: [] },
  { id: 'c', label: 'C', cluster: 'languages', usedIn: [] },
  { id: 'sql', label: 'SQL', cluster: 'languages', usedIn: [] },

  // Frameworks
  {
    id: 'spring',
    label: 'Spring Boot',
    cluster: 'frameworks',
    usedIn: ['zenohosp', 'medcord', 'influenzo'],
    core: true,
  },
  {
    id: 'react',
    label: 'React.js',
    cluster: 'frameworks',
    usedIn: ['zenohosp', 'medcord', 'influenzo', 'examgenius'],
    core: true,
  },
  { id: 'angular', label: 'Angular', cluster: 'frameworks', usedIn: ['optisol'] },
  { id: 'dotnet', label: '.NET 8', cluster: 'frameworks', usedIn: ['optisol'], core: true },
  { id: 'hibernate', label: 'Hibernate', cluster: 'frameworks', usedIn: ['influenzo'] },
  { id: 'node', label: 'Node.js', cluster: 'frameworks', usedIn: [] },
  { id: 'fastapi', label: 'FastAPI', cluster: 'frameworks', usedIn: [] },
  { id: 'django', label: 'Django REST', cluster: 'frameworks', usedIn: [] },
  { id: 'html', label: 'HTML', cluster: 'frameworks', usedIn: [] },
  { id: 'css', label: 'CSS', cluster: 'frameworks', usedIn: [] },

  // Data & Streaming
  { id: 'postgres', label: 'PostgreSQL', cluster: 'data', usedIn: ['medcord'], core: true },
  { id: 'redis', label: 'Redis', cluster: 'data', usedIn: ['medcord'] },
  { id: 'firebase', label: 'Firebase', cluster: 'data', usedIn: ['examgenius'] },
  { id: 'flyway', label: 'Flyway', cluster: 'data', usedIn: ['influenzo'] },
  { id: 'kafka', label: 'Apache Kafka', cluster: 'data', usedIn: [], core: true },
  { id: 'spark', label: 'Apache Spark', cluster: 'data', usedIn: [] },
  { id: 'mysql', label: 'MySQL', cluster: 'data', usedIn: [] },
  { id: 'mongodb', label: 'MongoDB', cluster: 'data', usedIn: [] },
  { id: 'supabase', label: 'Supabase', cluster: 'data', usedIn: [] },

  // Cloud & DevOps
  { id: 'azure', label: 'Microsoft Azure', cluster: 'cloud', usedIn: ['optisol'], core: true },
  { id: 'aws', label: 'AWS', cluster: 'cloud', usedIn: [] },
  { id: 'gcp', label: 'Google Cloud', cluster: 'cloud', usedIn: ['aicte', 'examgenius'] },
  { id: 'docker', label: 'Docker', cluster: 'cloud', usedIn: ['zenohosp', 'optisol'], core: true },
  { id: 'gha', label: 'GitHub Actions', cluster: 'cloud', usedIn: ['medcord'] },
  { id: 'vps', label: 'VPS deployment', cluster: 'cloud', usedIn: ['zenohosp'] },
  { id: 'sendgrid', label: 'SendGrid', cluster: 'cloud', usedIn: ['optisol'] },

  // AI / ML
  { id: 'mcp', label: 'MCP · LLM tooling', cluster: 'ai', usedIn: ['zenohosp'], core: true },
  { id: 'vertex', label: 'Vertex AI', cluster: 'ai', usedIn: ['examgenius'] },
  { id: 'ocr', label: 'Tesseract OCR', cluster: 'ai', usedIn: ['examgenius'] },
  { id: 'pytorch', label: 'PyTorch', cluster: 'ai', usedIn: [] },
  { id: 'tensorflow', label: 'TensorFlow', cluster: 'ai', usedIn: [] },
  { id: 'sklearn', label: 'Scikit-learn', cluster: 'ai', usedIn: [] },
  { id: 'pandas', label: 'Pandas', cluster: 'ai', usedIn: [] },
  { id: 'numpy', label: 'NumPy', cluster: 'ai', usedIn: [] },

  // MLOps & Monitoring
  { id: 'mlflow', label: 'MLflow', cluster: 'mlops', usedIn: [], core: true },
  { id: 'prometheus', label: 'Prometheus', cluster: 'mlops', usedIn: ['medcord'] },
  { id: 'grafana', label: 'Grafana', cluster: 'mlops', usedIn: ['medcord'] },
  { id: 'actuator', label: 'Spring Boot Actuator', cluster: 'mlops', usedIn: ['medcord'] },
  { id: 'k6', label: 'k6', cluster: 'mlops', usedIn: [] },
];
