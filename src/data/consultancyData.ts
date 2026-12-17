export type ProjectScopeOption =
  | 'Data Engineering & BI'
  | 'AI & Workflow Automation'
  | 'Bespoke Cloud Software'
  | 'Technical Advisory & Audit';

export interface ServiceItem {
  id: string;
  number: string;
  title: ProjectScopeOption;
  summary: string;
  deliverables: string[];
  outcomeMetric: string;
  iconName: 'database' | 'cpu' | 'cloud';
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface ApproachPillar {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  timeframe: string;
  summary: string;
  deliverables: string[];
  checkpoint: string;
}

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '64%',
    label: 'Faster month-end close',
    context: 'Automated dbt & Snowflake reconciliation across 14 UK retail entities',
  },
  {
    value: '18 hrs',
    label: 'Saved per analyst weekly',
    context: 'Deterministic AI document triage integrated into existing ERP workflows',
  },
  {
    value: '99.98%',
    label: 'Production API availability',
    context: 'Regulated UK cloud reporting services monitored under 24/7 SLA',
  },
  {
    value: '6 wks',
    label: 'Discovery to live release',
    context: 'Median delivery window for first measurable production capability',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'data-engineering',
    number: '01',
    title: 'Data Engineering & BI',
    summary:
      'Replace fragmented spreadsheets with governed cloud data warehouses, automated ingestion pipelines, and board-level reporting.',
    deliverables: [
      'Snowflake, BigQuery, and Microsoft Fabric lakehouse architecture',
      'Version-controlled dbt transformation models and automated data quality tests',
      'Executive Power BI and Looker semantic layers with row-level security',
    ],
    outcomeMetric: 'Single source of financial & operational truth',
    iconName: 'database',
  },
  {
    id: 'ai-automation',
    number: '02',
    title: 'AI & Workflow Automation',
    summary:
      'Deploy auditable AI agents and event-driven automations that process contracts, invoices, and operational queues with human-in-the-loop controls.',
    deliverables: [
      'Private UK-hosted document extraction and structured ERP/CRM ingestion',
      'Evaluated RAG knowledge assistants over internal compliance & policy estates',
      'Deterministic workflow orchestration with full audit trails and cost caps',
    ],
    outcomeMetric: 'Eliminate manual back-office re-keying',
    iconName: 'cpu',
  },
  {
    id: 'cloud-software',
    number: '03',
    title: 'Bespoke Cloud Software',
    summary:
      'Engineer resilient internal portals, client-facing platforms, and high-throughput APIs tailored to complex commercial workflows.',
    deliverables: [
      'TypeScript, React, and cloud-native microservices on AWS or Azure UK regions',
      'Zero-downtime legacy system integration, SSO authentication, and RBAC',
      'Infrastructure-as-Code with automated CI/CD and observability baked in',
    ],
    outcomeMetric: 'Full source-code & IP ownership from day one',
    iconName: 'cloud',
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    number: '01',
    title: 'UK-Based Enterprise Standards',
    description:
      'Senior engineering teams operating from London and Manchester. All platforms are architected for UK GDPR compliance, UK data residency, and ISO 27001-aligned security controls.',
  },
  {
    number: '02',
    title: 'Radical Delivery Transparency',
    description:
      'Fixed-milestone engagements with live fortnightly staging demos, open documentation, and direct Slack or Teams access to the principal engineers building your system.',
  },
  {
    number: '03',
    title: 'Measurable Commercial ROI',
    description:
      'Every project begins with an agreed operational baseline—hours recovered, reporting latency reduced, or infrastructure spend saved—verified against live telemetry after launch.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    phase: 'Phase One',
    title: 'Discovery',
    timeframe: 'Weeks 1–2',
    summary:
      'We audit your existing data estate, APIs, and manual operational bottlenecks to produce a concrete technical blueprint and costed ROI model.',
    deliverables: [
      'Architecture & data-readiness assessment across current systems',
      'Security, UK GDPR, and cloud residency compliance review',
      'Prioritised delivery roadmap with fixed-scope milestone pricing',
    ],
    checkpoint: 'Board-ready architecture sign-off & baseline KPIs',
  },
  {
    step: '02',
    phase: 'Phase Two',
    title: 'Build & Integrate',
    timeframe: 'Weeks 3–8',
    summary:
      'Our senior engineers ship production increments every two weeks, integrating directly into your identity, ERP, and cloud infrastructure with automated testing.',
    deliverables: [
      'Fortnightly working releases in your staging environment',
      'Automated unit, integration, and data-contract test suites',
      'Zero-downtime cutover runbooks and stakeholder UAT sessions',
    ],
    checkpoint: 'Production deployment & security sign-off',
  },
  {
    step: '03',
    phase: 'Phase Three',
    title: 'Scale & Support',
    timeframe: 'Ongoing',
    summary:
      'We empower your internal team with full documentation and operational training, backed by optional UK-hours SLA monitoring and continuous optimisation.',
    deliverables: [
      'Structured engineering handover and architecture runbooks',
      'Real-time observability, cost governance, and alert thresholds',
      'Quarterly capability reviews as business volume scales',
    ],
    checkpoint: '90-day post-launch ROI audit',
  },
];

export const PROJECT_SCOPE_OPTIONS: ProjectScopeOption[] = [
  'Data Engineering & BI',
  'AI & Workflow Automation',
  'Bespoke Cloud Software',
  'Technical Advisory & Audit',
];
