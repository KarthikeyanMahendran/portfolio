import type { Role } from './types';

export const experience: readonly Role[] = [
  {
    id: 'zenohosp',
    company: 'ZenoHosp',
    companyLegal: 'ZenloCare Pvt Ltd',
    title: 'Member of Technical Staff Intern',
    location: 'Chennai, India',
    start: '2026-02',
    end: null,
    branch: 'main',
    bullets: [
      'Building ZenoHosp, a hospital management platform live in 3+ hospitals serving 5,000+ patients using React.js and Spring Boot',
      'Designed multi-tenant architecture across 9 modules — OTM, HMS, People, Labs, Pharmacy, Finance, Inventory, Assets, Directory',
      'Deployed and maintained services on a VPS, containerized with Docker for consistent builds and faster releases',
      'Productionized LLM-driven tooling (prompt engineering, MCP) to automate test-case generation and regression testing',
    ],
  },
  {
    id: 'optisol',
    company: 'Optisol Business Solutions',
    companyLegal: 'Optisol Business Solutions Pvt Ltd',
    title: 'Software Developer Intern',
    location: 'Chennai, India',
    start: '2025-11',
    end: '2026-02',
    branch: 'release/mail-service',
    bullets: [
      'Developed an internal mail service module enabling secure internal and external email communication',
      'Awarded the Spot Award for delivering the production-ready module within 45 days',
    ],
    badge: 'Spot Award',
  },
  {
    id: 'aicte',
    company: 'AICTE – Google Cloud',
    companyLegal: 'AICTE – Google Cloud Cybersecurity Internship',
    title: 'Cybersecurity Intern',
    location: 'Remote',
    start: '2025-07',
    end: '2025-08',
    branch: 'security/gcp',
    bullets: [
      'Worked with Security Command Center, IAM and Chronicle SIEM within Google Cloud Platform',
      'Improved knowledge of threat detection, network monitoring and cloud security compliance',
    ],
  },
];
