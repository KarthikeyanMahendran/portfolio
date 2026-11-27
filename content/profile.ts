import { asset } from '@/lib/asset';
import type { Metric, Profile } from './types';

export const profile: Profile = {
  name: 'Karthikeyan Mahendran',
  firstName: 'Karthikeyan',
  handle: 'karthikeyan.os',
  roles: ['Full-Stack Engineer', 'Backend & Distributed Systems', 'AI / LLM Tooling'],
  summary:
    'Software engineer building multi-tenant, fault-tolerant platforms: hospital software live in 3+ hospitals for 5,000+ patients, a mail service used by 1,000+ people, and an exam system for 10,000+ students. I work across Java, Spring Boot, React, PostgreSQL and .NET, shipping on Docker, Azure and Google Cloud.',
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
    href: asset('/Karthikeyan_Mahendran_Resume.pdf'),
    fileName: 'Karthikeyan_Mahendran_Resume.pdf',
  },
  avatar: null,
  education: {
    school: 'Chennai Institute of Technology',
    degree: 'B.Tech Information Technology',
    grade: 'CGPA 8.58/10',
    period: '2024 – 2028',
    location: 'Chennai, India',
  },
};

export const metrics: readonly Metric[] = [
  { id: 'hospitals', value: 3, suffix: '+', label: 'hospitals live' },
  { id: 'patients', value: 5000, suffix: '+', label: 'patients served' },
  { id: 'modules', value: 9, suffix: '', label: 'integrated modules' },
  { id: 'sso', value: 8, suffix: '', label: 'apps on single sign-on' },
  { id: 'students', value: 10000, suffix: '+', label: 'students on ExamGenius' },
  { id: 'mail', value: 1000, suffix: '+', label: 'Jiffy Mail users' },
];

export const hireMailto = `mailto:${profile.email}?subject=${encodeURIComponent(
  'sudo hire karthikeyan — let’s talk',
)}`;
