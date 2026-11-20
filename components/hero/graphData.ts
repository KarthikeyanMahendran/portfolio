/** Core technologies shown in the hero network (all from the résumé summary/skills). */
export const heroNodes = [
  'Java',
  'Spring Boot',
  'React',
  'PostgreSQL',
  'Kafka',
  'Docker',
  'MLflow',
  'MCP',
] as const;

export type HeroNode = (typeof heroNodes)[number];

/** Illustrative "message bus" links between the technologies. */
export const heroEdges: readonly (readonly [HeroNode, HeroNode])[] = [
  ['Java', 'Spring Boot'],
  ['Spring Boot', 'React'],
  ['Spring Boot', 'PostgreSQL'],
  ['Spring Boot', 'Kafka'],
  ['Kafka', 'PostgreSQL'],
  ['Spring Boot', 'Docker'],
  ['Docker', 'MLflow'],
  ['MLflow', 'Kafka'],
  ['MCP', 'Spring Boot'],
  ['MCP', 'React'],
  ['Docker', 'Java'],
  ['React', 'MCP'],
];

export const heroGraphLabel = `Network diagram of core technologies — ${heroNodes.join(
  ', ',
)} — connected like services on a message bus.`;
