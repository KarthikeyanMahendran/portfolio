import type { Project } from './types';

export const projects: readonly Project[] = [
  {
    id: 'medcord',
    name: 'MedCord',
    tagline: 'Rural Case Rooms',
    status: 'shipped',
    statusLabel: 'shipped',
    // TODO(karthikeyan): add MedCord dates, e.g. 'Mar 2026 – May 2026'. Hidden while null.
    period: null,
    // TODO(karthikeyan): replace with your specific role on MedCord (it was co-developed).
    role: 'Co-developer',
    stack: [
      'Java 21',
      'Spring Boot 4',
      'PostgreSQL',
      'React 19',
      'TypeScript',
      'Nexconn SDK',
      'GitHub Actions',
    ],
    summary:
      'Co-developed and shipped a real-time platform where health workers send patient cases and verified doctors respond in live rooms.',
    highlights: [
      'Co-developed and shipped a real-time platform where health workers send patient cases and verified doctors respond in live rooms, with 143 REST endpoints, 23 database migrations and a deployed React front end',
      'Built a fault-tolerant chat & call layer (Nexconn SDK) with PostgreSQL as source of truth, degrading safely offline',
      'Engineered an Outbreak Radar (scheduled job clustering cases by area within 72 hours) and a Care Fund with a doctor-approval workflow and row-level locking against double-processing',
      'Wrote 218 automated unit & integration tests (119 backend against real PostgreSQL, 99 frontend) with CI on every push via GitHub Actions',
      'Added Redis caching, k6 load tests and Prometheus/Grafana metrics via Spring Actuator',
    ],
    metrics: [
      { value: '143', label: 'REST endpoints' },
      { value: '23', label: 'database migrations' },
      { value: '218', label: 'automated tests', note: '119 backend · 99 frontend' },
      { value: 'every push', label: 'CI via GitHub Actions' },
    ],
    architecture: {
      width: 680,
      height: 380,
      description:
        'MedCord architecture: a React 19 front end calls a Spring Boot 4 API over REST and joins live rooms through a Nexconn SDK chat and call layer. The API persists to PostgreSQL, the source of truth, and caches in Redis. A scheduled Outbreak Radar job clusters cases from PostgreSQL, the Care Fund workflow uses row-level locking, metrics flow to Prometheus and Grafana via Spring Actuator, and GitHub Actions runs CI on every push.',
      nodes: [
        {
          id: 'obs',
          label: 'Prometheus · Grafana',
          sub: 'via Spring Actuator',
          x: 100,
          y: 70,
          kind: 'infra',
        },
        { id: 'web', label: 'React 19 app', sub: 'TypeScript', x: 100, y: 190, kind: 'client' },
        {
          id: 'ci',
          label: 'GitHub Actions',
          sub: 'CI on every push',
          x: 100,
          y: 310,
          kind: 'infra',
        },
        {
          id: 'rtc',
          label: 'Chat & call layer',
          sub: 'Nexconn SDK',
          x: 340,
          y: 70,
          kind: 'service',
        },
        {
          id: 'api',
          label: 'Spring Boot 4 API',
          sub: 'Java 21 · 143 endpoints',
          x: 340,
          y: 190,
          kind: 'service',
        },
        {
          id: 'radar',
          label: 'Outbreak Radar',
          sub: 'scheduled · 72h window',
          x: 340,
          y: 310,
          kind: 'job',
        },
        { id: 'redis', label: 'Redis', sub: 'cache', x: 580, y: 70, kind: 'store' },
        { id: 'pg', label: 'PostgreSQL', sub: 'source of truth', x: 580, y: 190, kind: 'store' },
        {
          id: 'fund',
          label: 'Care Fund',
          sub: 'row-level locking',
          x: 580,
          y: 310,
          kind: 'service',
        },
      ],
      edges: [
        { from: 'web', to: 'api', label: 'REST' },
        { from: 'web', to: 'rtc', label: 'live rooms' },
        { from: 'rtc', to: 'api', label: 'persist' },
        { from: 'api', to: 'pg' },
        { from: 'api', to: 'redis', label: 'cache' },
        { from: 'radar', to: 'pg', label: 'cluster' },
        { from: 'api', to: 'fund' },
        { from: 'fund', to: 'pg', label: 'lock' },
        { from: 'api', to: 'obs', label: 'metrics' },
        { from: 'ci', to: 'web' },
        { from: 'ci', to: 'api' },
      ],
    },
    demo: {
      kind: 'outbreak-radar',
      title: 'Outbreak Radar',
      blurb:
        'Cases that land in the same district within a 72-hour window are clustered and raised as an alert.',
    },
    // TODO(karthikeyan): add the MedCord repository URL if it is public.
    repo: null,
    size: 'lg',
  },
  {
    id: 'influenzo',
    name: 'Influenzo',
    tagline: 'Influencer-led discovery across India',
    status: 'in-progress',
    statusLabel: 'in progress',
    period: 'In progress',
    role: 'Builder',
    stack: ['Spring Boot', 'Hibernate', 'Flyway', 'React'],
    summary:
      'A platform connecting influencers, their followers, food spots and tourist spots across India.',
    highlights: [
      'Building a platform connecting influencers, their followers, food spots and tourist spots across India',
      'Generates recommendations based on influencer following, ratings, relevance and cost',
      'Targeting 10,000+ influencers at launch; pitching it to leadership as a scalable discovery product',
    ],
    metrics: [
      { value: '10,000+', label: 'influencers targeted at launch', note: 'target, not yet live' },
      { value: '4', label: 'ranking signals', note: 'following · rating · relevance · cost' },
    ],
    architecture: {
      width: 680,
      height: 360,
      description:
        'Influenzo architecture: a React front end calls a Spring Boot API built on Hibernate. A recommendation engine ranks food and tourist spots by influencer following, rating, relevance and cost. Schema changes are managed with Flyway migrations.',
      nodes: [
        { id: 'web', label: 'React app', sub: 'followers browse', x: 100, y: 170, kind: 'client' },
        { id: 'api', label: 'Spring Boot API', sub: 'Hibernate', x: 340, y: 170, kind: 'service' },
        {
          id: 'rec',
          label: 'Recommendation engine',
          sub: 'following · rating · relevance · cost',
          x: 340,
          y: 295,
          kind: 'job',
        },
        { id: 'db', label: 'Database', sub: 'Flyway migrations', x: 580, y: 170, kind: 'store' },
        {
          id: 'catalog',
          label: 'Spots catalogue',
          sub: 'food · tourist',
          x: 580,
          y: 60,
          kind: 'store',
        },
      ],
      edges: [
        { from: 'web', to: 'api', label: 'REST' },
        { from: 'api', to: 'db' },
        { from: 'api', to: 'rec', label: 'rank' },
        { from: 'rec', to: 'db' },
        { from: 'api', to: 'catalog' },
      ],
    },
    demo: {
      kind: 'influenzo-map',
      title: 'Recommendation map',
      blurb:
        'Pick an influencer and see food and tourist spots ranked by rating, relevance and cost.',
    },
    // TODO(karthikeyan): add the Influenzo repository URL if it is public.
    repo: null,
    size: 'md',
  },
  {
    id: 'examgenius',
    name: 'ExamGenius',
    tagline: 'Automated question paper generator',
    status: 'shipped',
    statusLabel: 'shipped',
    period: 'Aug 2025 – Sep 2025',
    role: 'Builder',
    stack: ['Node.js', 'TypeScript', 'Firebase'],
    summary:
      'An automated question paper generator used for conducting internal college examinations.',
    highlights: [
      'Built an Automated Question Paper Generator used for conducting internal college examinations',
      'Supports question-bank uploads, unit-wise generation and LaTeX math; auth, database and hosting on Firebase',
    ],
    metrics: [
      { value: 'Internal exams', label: 'used to conduct college examinations' },
      { value: 'LaTeX', label: 'math rendering' },
      { value: 'Unit-wise', label: 'paper generation' },
    ],
    architecture: {
      width: 680,
      height: 360,
      description:
        'ExamGenius architecture: a Node.js and TypeScript web app handles question-bank uploads and unit-wise paper generation with LaTeX math rendering. Firebase provides authentication, the database and hosting.',
      nodes: [
        {
          id: 'web',
          label: 'Web app',
          sub: 'Node.js · TypeScript',
          x: 100,
          y: 180,
          kind: 'client',
        },
        { id: 'upload', label: 'Question bank', sub: 'uploads', x: 340, y: 60, kind: 'service' },
        { id: 'gen', label: 'Paper generator', sub: 'unit-wise', x: 340, y: 180, kind: 'service' },
        { id: 'latex', label: 'LaTeX renderer', sub: 'math', x: 340, y: 300, kind: 'job' },
        { id: 'auth', label: 'Firebase Auth', x: 580, y: 60, kind: 'infra' },
        { id: 'db', label: 'Firebase database', x: 580, y: 180, kind: 'store' },
        { id: 'host', label: 'Firebase Hosting', x: 580, y: 300, kind: 'infra' },
      ],
      edges: [
        { from: 'web', to: 'upload' },
        { from: 'web', to: 'gen' },
        { from: 'gen', to: 'latex' },
        { from: 'upload', to: 'db' },
        { from: 'gen', to: 'db' },
        { from: 'upload', to: 'auth', label: 'auth' },
        { from: 'latex', to: 'host', label: 'served' },
      ],
    },
    demo: {
      kind: 'exam-genius',
      title: 'Paper generator',
      blurb: 'Choose a unit and watch a question paper assemble itself, LaTeX included.',
    },
    // TODO(karthikeyan): add the ExamGenius repository URL if it is public.
    repo: null,
    size: 'md',
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
