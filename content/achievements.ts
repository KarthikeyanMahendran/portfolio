import type { Achievement } from './types';

export const achievements: readonly Achievement[] = [
  { id: 'iimb', title: 'IIM Bangalore', detail: 'Finalist', kind: 'finalist' },
  { id: 'pocketfm', title: 'Zero to One by PocketFM', detail: 'Finalist', kind: 'finalist' },
  { id: 'smartmotion', title: 'Smart Motion Hackathon', detail: 'Finalist', kind: 'finalist' },
  { id: 'zenith', title: 'Zenith Hackathon', detail: 'Finalist', kind: 'finalist' },
  { id: 'gcloud', title: 'Google Cloud Skill Badges', detail: '6 badges', kind: 'badge' },
  { id: 'leetcode', title: 'LeetCode', detail: '300+ problems solved', kind: 'milestone' },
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
