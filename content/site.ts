/** Section registry — drives nav, command palette, event stream and service headers. */
export const sections = [
  { id: 'hero', label: 'Home', service: 'karthikeyan.os', version: 'v2026.11' },
  { id: 'metrics', label: 'Impact', service: 'metrics-exporter', version: 'v1.4.0' },
  { id: 'zenohosp', label: 'ZenoHosp', service: 'zenohosp-gateway', version: 'v1.9.0' },
  { id: 'experience', label: 'Experience', service: 'deploy-history', version: 'v3.0.0' },
  { id: 'systems', label: 'Projects', service: 'services', version: 'v2.2.0' },
  { id: 'skills', label: 'Skills', service: 'dependency-graph', version: 'v1.1.0' },
  { id: 'achievements', label: 'Achievements', service: 'trophy-shelf', version: 'v1.0.3' },
  { id: 'github', label: 'GitHub', service: 'github-sync', version: 'v1.0.0' },
  { id: 'contact', label: 'Contact', service: 'open-connection', version: 'v1.0.0' },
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
