import type { Metric, Profile } from './types';

export const profile: Profile = {
  name: 'Karthikeyan Mahendran',
  firstName: 'Karthikeyan',
  handle: 'karthikeyan.os',
  roles: ['Full-Stack Engineer', 'Backend & Distributed Systems', 'AI / LLM Tooling'],
  summary:
    'Software engineer building scalable, fault-tolerant systems and APIs, with healthcare software live in 3+ hospitals for 5,000+ patients. Skilled in Java, Spring Boot, React, PostgreSQL, Kafka, CI/CD and ML/LLM features (MLflow, RAG, MCP).',
  location: 'Chennai, India',
  email: 'karthikmahendran29@gmail.com',
  links: {
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/karthikeyan-mahendran',
    },
    github: [
      { label: 'KarthikeyanMahendran', href: 'https://github.com/KarthikeyanMahendran' },
      { label: 'KarthiZenoHosp', href: 'https://github.com/KarthiZenoHosp' },
    ],
  },
  resume: {
    href: '/Karthikeyan_Mahendran_Resume.pdf',
    fileName: 'Karthikeyan_Mahendran_Resume.pdf',
  },
  buildingSince: '2026-02-01T00:00:00+05:30',
  avatar: null,
  education: {
    school: 'Chennai Institute of Technology',
    degree: 'B.Tech Information Technology',
    grade: 'CGPA 8.58/10',
    period: '2024 – 2028',
    location: 'Chennai, India',
    coursework: [
      'Object-Oriented Programming',
      'Data Structures & Algorithms',
      'Computer Networks',
      'Database Systems',
    ],
  },
};

export const metrics: readonly Metric[] = [
  { id: 'hospitals', value: 3, suffix: '+', label: 'hospitals live' },
  { id: 'patients', value: 5000, suffix: '+', label: 'patients served' },
  { id: 'modules', value: 9, suffix: '', label: 'integrated modules' },
  { id: 'endpoints', value: 143, suffix: '', label: 'REST endpoints' },
  { id: 'tests', value: 218, suffix: '', label: 'automated tests' },
  { id: 'leetcode', value: 300, suffix: '+', label: 'LeetCode problems' },
];

export const hireMailto = `mailto:${profile.email}?subject=${encodeURIComponent(
  'sudo hire karthikeyan — let’s talk',
)}`;
