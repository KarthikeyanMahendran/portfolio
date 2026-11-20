import type { EntityId, Skill, SkillCluster } from './types';

export const clusters: readonly SkillCluster[] = [
  { id: 'languages', label: 'Languages' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'data', label: 'Data & Streaming' },
  { id: 'ai', label: 'AI/ML & MLOps' },
  { id: 'cloud', label: 'Cloud & DevOps' },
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
 * `usedIn` only lists links stated on the résumé (a project's stack line or a role's
 * bullets). Skills with an empty list are listed in Technical Skills but not tied to
 * a specific role or project there.
 */
export const skills: readonly Skill[] = [
  // Languages
  { id: 'java', label: 'Java', cluster: 'languages', usedIn: ['medcord'], core: true },
  {
    id: 'typescript',
    label: 'TypeScript',
    cluster: 'languages',
    usedIn: ['medcord', 'examgenius'],
    core: true,
  },
  { id: 'javascript', label: 'JavaScript', cluster: 'languages', usedIn: [] },
  { id: 'python', label: 'Python', cluster: 'languages', usedIn: [] },
  { id: 'csharp', label: 'C#', cluster: 'languages', usedIn: [] },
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
    usedIn: ['zenohosp', 'medcord', 'influenzo'],
    core: true,
  },
  { id: 'node', label: 'Node.js', cluster: 'frameworks', usedIn: ['examgenius'] },
  { id: 'hibernate', label: 'Hibernate', cluster: 'frameworks', usedIn: ['influenzo'] },
  { id: 'express', label: 'Express.js', cluster: 'frameworks', usedIn: [] },
  { id: 'fastapi', label: 'FastAPI', cluster: 'frameworks', usedIn: [] },
  { id: 'django', label: 'Django REST', cluster: 'frameworks', usedIn: [] },
  { id: 'dotnet', label: '.NET 8', cluster: 'frameworks', usedIn: [] },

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

  // AI / ML & MLOps
  { id: 'mcp', label: 'MCP', cluster: 'ai', usedIn: ['zenohosp'], core: true },
  { id: 'prompt', label: 'Prompt Engineering', cluster: 'ai', usedIn: ['zenohosp'] },
  { id: 'llm', label: 'LLM integration', cluster: 'ai', usedIn: ['zenohosp'] },
  { id: 'mlflow', label: 'MLflow', cluster: 'ai', usedIn: [], core: true },
  { id: 'rag', label: 'RAG', cluster: 'ai', usedIn: [] },
  { id: 'langchain', label: 'LangChain', cluster: 'ai', usedIn: [] },
  { id: 'langgraph', label: 'LangGraph', cluster: 'ai', usedIn: [] },
  { id: 'vector', label: 'Vector Search', cluster: 'ai', usedIn: [] },
  { id: 'pytorch', label: 'PyTorch', cluster: 'ai', usedIn: [] },
  { id: 'tensorflow', label: 'TensorFlow', cluster: 'ai', usedIn: [] },
  { id: 'sklearn', label: 'Scikit-learn', cluster: 'ai', usedIn: [] },

  // Cloud & DevOps
  { id: 'docker', label: 'Docker', cluster: 'cloud', usedIn: ['zenohosp'], core: true },
  { id: 'vps', label: 'VPS Deployment', cluster: 'cloud', usedIn: ['zenohosp'] },
  { id: 'gha', label: 'GitHub Actions', cluster: 'cloud', usedIn: ['medcord'] },
  { id: 'prometheus', label: 'Prometheus', cluster: 'cloud', usedIn: ['medcord'] },
  { id: 'grafana', label: 'Grafana', cluster: 'cloud', usedIn: ['medcord'] },
  { id: 'gcp', label: 'GCP', cluster: 'cloud', usedIn: ['aicte'] },
  { id: 'aws', label: 'AWS', cluster: 'cloud', usedIn: [] },
  { id: 'azure', label: 'Azure', cluster: 'cloud', usedIn: [] },
  { id: 'linux', label: 'Linux', cluster: 'cloud', usedIn: [] },
];

/** Extra skill groups from the résumé shown as text (recruiter view, skills section). */
export const practices = {
  'System Design': [
    'OOP',
    'SOLID principles',
    'Clean architecture',
    'Scalable fault-tolerant systems',
    'REST APIs',
    'Microservices',
    'Caching',
  ],
  'AI Engineering': [
    'LLM integration',
    'Prompt Engineering',
    'Model Context Protocol (MCP)',
    'AI agents',
    'AI-assisted testing',
  ],
  'Developer Tools': [
    'Git / GitHub',
    'GitLab',
    'CI/CD pipelines',
    'Automated testing',
    'Postman',
    'Meld',
    'n8n',
    'MLflow',
    'LangSmith',
  ],
  'Also listed': ['Pandas', 'NumPy', 'HTML', 'CSS'],
} as const;
