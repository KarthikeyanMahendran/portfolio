import type { Achievement } from './types';

export const achievements: readonly Achievement[] = [
  { id: 'pocketfm', title: 'PocketFM × OpenAI (IIMB)', detail: 'Finalist', kind: 'finalist' },
  {
    id: 'smartmotion',
    title: 'Smart Motion Hackathon (Bonfiglioli × CIT)',
    detail: 'Finalist',
    kind: 'finalist',
  },
  { id: 'zenith', title: 'Zenith Hackathon', detail: 'Finalist', kind: 'finalist' },
  {
    id: 'leetcode',
    title: 'LeetCode',
    detail: 'Contest rating 1641 · 300+ solved',
    kind: 'milestone',
  },
  { id: 'gcloud', title: 'Google Cloud Skill Badges', detail: '6 badges', kind: 'badge' },
  { id: 'symposium', title: 'Technical Symposium', detail: 'Organizer', kind: 'community' },
  { id: 'eduskills', title: 'EduSkills', detail: 'Cohort 12', kind: 'community' },
];

export const certifications: readonly { title: string; issuer?: string }[] = [
  { title: 'Google Cloud Cybersecurity', issuer: 'Google' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco' },
  { title: 'Introduction to Modern AI' },
  { title: 'Intro to IoT & Digital Transformation' },
  { title: 'Introduction to Data Science' },
  { title: 'AI Fundamentals', issuer: 'IBM' },
];
