import type { CaseStudy } from './types'

const incura: CaseStudy = {
  slug: 'incura',
  name: 'Incura',
  category: 'AI & Voice',
  summary:
    'Main engineer for ClearClaim, a medical-billing audit platform, owning its guardrailed Python LLM layer and full AWS infrastructure in OpenTofu.',
  label: 'Guardrailed LLM + IaC',
  year: '2026',
  kind: 'Work',
  role: 'Founding Engineer (part-time)',
  stack: [
    'Python',
    'FastAPI',
    'PostgreSQL',
    'Celery',
    'Next.js',
    'AWS Bedrock',
    'OpenTofu',
    'GitHub Actions',
  ],
  problem: [
    'Medical practices routinely lose revenue when insurers pay less than contracted rates. Catching underpayments means auditing billed charges, payer remittances, and contract terms claim by claim.',
    'ClearClaim automates that audit and drafts appeals. Using an LLM helps explain findings quickly, but fabricated citations, billing codes, or dollar amounts create immediate compliance and financial risk.',
  ],
  built: [
    {
      title: 'ClearClaim multi-tenant backend',
      text: 'Built the core Python 3.13, FastAPI, SQLAlchemy, and Celery service connecting billing records, insurer payments, and contract rules, turning shortfalls into evidence-backed findings.',
    },
    {
      title: 'Code-enforced LLM output guardrails',
      text: 'Validated every generated output in Python so citations must map to retrieved sources, and dollar amounts and billing codes must match the practice database. Non-compliant responses are rejected.',
    },
    {
      title: 'Prompt evaluation regression gate',
      text: 'Added a fixed evaluation dataset that runs against candidate prompts and blocks rollout if scores drop below the active prompt.',
    },
    {
      title: 'Provider-neutral inference boundary',
      text: 'Routed Claude calls through either OpenRouter or AWS Bedrock behind one interface, logging per-call tokens and latency with zero patient data in logs.',
    },
    {
      title: 'AWS infrastructure in OpenTofu',
      text: 'Provisioned staging, production, and on-demand QA environments (VPC, ECS, RDS Postgres 17, KMS, SQS, Cognito, CloudTrail, GuardDuty) deployed via GitHub Actions OIDC with no long-lived keys.',
    },
  ],
  decisions: [
    {
      choice: 'Enforce output constraints in Python, not just in prompts',
      reason:
        'Prompt instructions drift and get bypassed on edge cases. Checking citations, billing codes, and dollar figures programmatically guarantees invalid outputs are rejected before a user sees them.',
    },
    {
      choice: 'Prefer exact code and keyword retrieval',
      reason:
        'Medical billing depends on exact procedure and denial codes. Deterministic retrieval returns predictable sources for the same claim, making evaluations repeatable and easier to debug than fuzzy similarity search.',
    },
    {
      choice: 'Codify AWS security boundaries from day one',
      reason:
        'Handling PHI requires strict access boundaries. Managing the AWS Organization, SCPs, KMS keys, and ECS plan-time guards in OpenTofu makes every permission change reviewable in a pull request.',
    },
  ],
  result: [
    'First engineer after the CEO, CTO, and COO; primary builder of ClearClaim.',
    'Production LLM layer powers finding explanations, appeal drafts, and a practice advisor without ungrounded figures.',
    'Staging, production, and on-demand QA environments all deploy cleanly from the same OpenTofu code via OIDC.',
  ],
  system: {
    flow: `billing[Billed] --> audit[Audit engine]
paid[Paid] --> audit
terms[Contract] --> audit
audit --> finding[Findings]
finding --> llm[LLM layer]
gate[Evaluation gate] --> llm
llm --> rules[Output rules]
rules --> appeal[Appeal draft]`,
    steps: [
      {
        title: 'Audit',
        text: 'Compares billed charges, insurer payments, and contracted rates claim by claim.',
        path: ['billing>audit', 'paid>audit', 'terms>audit'],
      },
      {
        title: 'Record',
        text: 'Stores each shortfall as a finding linked to its source evidence.',
        path: ['audit>finding'],
      },
      {
        title: 'Draft',
        text: 'Generates explanations and appeal drafts using prompts that cleared the evaluation gate.',
        path: ['finding>llm', 'gate>llm'],
      },
      {
        title: 'Verify',
        text: 'Python guardrails verify citations, dollar figures, and billing codes before returning the draft.',
        path: ['llm>rules', 'rules>appeal'],
      },
    ],
  },
}

export default incura
