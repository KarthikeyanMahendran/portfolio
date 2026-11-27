/**
 * ZenoHosp architecture explorer content — every module line comes from the résumé.
 */

export interface TenantModule {
  id: string;
  name: string;
  summary: string;
}

export const zenohosp = {
  name: 'ZenoHosp',
  tagline: 'Multi-tenant hospital management platform',
  stats: [
    { value: '3+', label: 'hospitals live' },
    { value: '5,000+', label: 'patients served' },
    { value: '9', label: 'modules' },
    { value: '8', label: 'apps on SSO' },
  ],
  stack: ['React.js', 'Spring Boot', 'JWT SSO', 'RBAC', 'Docker', 'VPS', 'MCP-based AI testing'],
  tenants: [
    { id: 'a', label: 'Tenant A' },
    { id: 'b', label: 'Tenant B' },
    { id: 'c', label: 'Tenant C' },
  ],
  /** Tenants the visitor can switch between to see isolation. */
  switchable: ['a', 'b'] as const,
  isolationNote:
    'Single sign-on across 8 apps with JWT and a shared session cookie, and tenant checks plus RBAC on every API — so one hospital’s records never reach another’s.',
  modules: [
    {
      id: 'otm',
      name: 'OTM',
      summary: 'Operation theatre: surgery scheduling with consumable tracking.',
    },
    {
      id: 'hms',
      name: 'HMS',
      summary:
        'OPD, IPD, admissions and billing, with GST-compliant, gap-free invoice numbers per GSTIN via a DB trigger.',
    },
    {
      id: 'people',
      name: 'People',
      summary:
        'HR and payroll with biometric attendance and statutory pay (PF, ESI, PT, TDS) on exact decimals, versioned by date.',
    },
    {
      id: 'labs',
      name: 'Labs',
      summary:
        'Lab and radiology workflows from sample to report, with idempotent batch ordering to prevent duplicate orders.',
    },
    {
      id: 'pharmacy',
      name: 'Pharmacy',
      summary:
        'Counter and ward dispensing, returns and credit notes with per-store GSTIN billing; 270+ automated tests.',
    },
    {
      id: 'finance',
      name: 'Finance',
      summary:
        'GST books per GSTIN with output and input tax registers, GSTR-2B matching and TDS reports for audit.',
    },
    {
      id: 'inventory',
      name: 'Inventory',
      summary:
        'Procurement from indent and PO to goods receipt and billing, with returns, low-stock alerts and vendor payments.',
    },
    {
      id: 'assets',
      name: 'Assets',
      summary: 'Biomedical equipment lifecycle with AMC, calibration and transfers.',
    },
    {
      id: 'directory',
      name: 'Directory',
      summary: 'Shared directory for each tenant, behind the same SSO and tenant checks.',
    },
  ] satisfies readonly TenantModule[],
} as const;

export type TenantId = (typeof zenohosp.tenants)[number]['id'];
export type SwitchableTenant = (typeof zenohosp.switchable)[number];
