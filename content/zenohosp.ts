/**
 * ZenoHosp architecture explorer content.
 *
 * Facts from the résumé: multi-tenant, 9 modules, React.js + Spring Boot,
 * Docker on a VPS, MCP-based AI testing, live in 3+ hospitals / 5,000+ patients.
 *
 * TODO(karthikeyan): module `summary` lines are deliberately generic (derived from
 * the module names only). Replace them with what each module actually does.
 * TODO(karthikeyan): confirm the tenant isolation wording (schema-per-tenant,
 * row-level, database-per-tenant…) — `isolationNote` stays neutral until then.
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
  ],
  stack: ['React.js', 'Spring Boot', 'Docker', 'VPS', 'MCP-based AI testing'],
  tenants: [
    { id: 'a', label: 'Tenant A' },
    { id: 'b', label: 'Tenant B' },
    { id: 'c', label: 'Tenant C' },
  ],
  /** Tenants the visitor can switch between to see isolation. */
  switchable: ['a', 'b'] as const,
  isolationNote:
    'Every request carries its tenant context from the gateway to the data layer, so one hospital’s records never reach another’s.',
  modules: [
    { id: 'otm', name: 'OTM', summary: 'OTM module, served per tenant behind the shared gateway.' },
    {
      id: 'hms',
      name: 'HMS',
      summary: 'Core hospital management module for each tenant hospital.',
    },
    { id: 'people', name: 'People', summary: 'People module for each hospital’s staff records.' },
    { id: 'labs', name: 'Labs', summary: 'Laboratory module, scoped to the requesting hospital.' },
    {
      id: 'pharmacy',
      name: 'Pharmacy',
      summary: 'Pharmacy module, scoped to the requesting hospital.',
    },
    { id: 'finance', name: 'Finance', summary: 'Finance module with tenant-isolated records.' },
    {
      id: 'inventory',
      name: 'Inventory',
      summary: 'Inventory module with tenant-isolated stock data.',
    },
    {
      id: 'assets',
      name: 'Assets',
      summary: 'Asset module for each hospital’s equipment records.',
    },
    { id: 'directory', name: 'Directory', summary: 'Directory module for each tenant’s lookups.' },
  ] satisfies readonly TenantModule[],
} as const;

export type TenantId = (typeof zenohosp.tenants)[number]['id'];
export type SwitchableTenant = (typeof zenohosp.switchable)[number];
