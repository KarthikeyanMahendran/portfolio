/** Section registry — drives nav, command palette and the event stream. */
export const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'metrics', label: 'Impact' },
  { id: 'zenohosp', label: 'ZenoHosp' },
  { id: 'experience', label: 'Experience' },
  { id: 'systems', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

export function getSection(id: SectionId) {
  const section = sections.find((s) => s.id === id);
  if (!section) throw new Error(`Unknown section ${id}`);
  return section;
}

export const navSections: readonly SectionId[] = [
  'zenohosp',
  'experience',
  'systems',
  'skills',
  'contact',
];

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const storageKeys = {
  theme: 'kos-theme',
  recruiter: 'kos-recruiter',
  booted: 'kos-booted',
  eventbar: 'kos-eventbar',
} as const;
