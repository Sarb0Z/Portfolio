import { TechStack } from '@/components/techStack'

// Professional types
export type ProfessionalType = 'full-time' | 'part-time' | 'internship' | 'contract' | 'remote'
// Non-professional types
export type NonProfessionalType = 'personal-project' | 'open-source' | 'volunteer' | 'education'
// Combined type
export type ExperienceType = ProfessionalType | NonProfessionalType

export interface ExperienceData {
  id: string // Unique identifier
  title: string // Job title or project name
  company: string // Company name or project/org name
  location: string // A city, or "remote"; the same word as the type's label is left out
  href?: string // Company/project link
  startDate: string // e.g., "April 2025"
  endDate?: string // e.g., "Present" or "December 2024"
  type: ExperienceType // Shown under the title, by its label below
  achievements: string[] // Bullet points; one may end in "[https://address]", shown as a link
  techStack: TechStack[] // Technologies used
}

// The words for each type on the Experience page
export const experienceTypeConfig: Record<
  ExperienceType,
  {
    label: string
  }
> = {
  // === Professional Types ===
  'full-time': {
    label: 'Full-time',
  },
  'part-time': {
    label: 'Part-time',
  },
  internship: {
    label: 'Internship',
  },
  contract: {
    label: 'Contract',
  },
  remote: {
    label: 'Remote',
  },
  // === Non-Professional Types ===
  'personal-project': {
    label: 'Personal project',
  },
  'open-source': {
    label: 'Open source',
  },
  volunteer: {
    label: 'Volunteer',
  },
  education: {
    label: 'Education',
  },
}

const experienceData: ExperienceData[] = [
  {
    id: 'incura',
    title: 'Founding Engineer',
    company: 'Incura',
    location: 'remote',
    startDate: 'August 2026',
    endDate: 'Present',
    type: 'part-time',
    achievements: [
      'First engineer after the CEO, CTO, and COO. Built ClearClaim as primary engineer: audits medical practice billing against insurer payments and contract rates, logs shortfalls with evidence, and drives appeals',
      'Built the Python LLM layer over Claude (OpenRouter and AWS Bedrock) with an evaluation regression gate and code-enforced guardrails binding every citation to retrieved sources and every dollar figure to practice data',
      'Owned all AWS infrastructure in OpenTofu across staging, production, and on-demand QA environments deployed via GitHub Actions OIDC with no long-lived keys',
    ],
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'Next.js', 'AWS', 'OpenTofu'],
  },
  {
    id: 'colloid-swarm',
    title: 'Author and maintainer',
    company: 'Colloid Swarm',
    location: 'Open source',
    href: 'https://github.com/Sarb0Z/colloid-swarm',
    startDate: 'June 2026',
    endDate: 'Present',
    type: 'open-source',
    achievements: [
      'Portable multi-agent development scaffold adopted company-wide for roughly 50 engineers',
      'Seven scoped personas (explorer, implementer, reviewer, QA verifier, researcher, mechanic, learning reporter) routed across three cost tiers, with hostile review running as an independent gate',
      'Single canonical layer of instructions, skills, hook policies, and MCP registry with thin adapters for Claude Code, Codex, Kimi, and GitHub Copilot',
      'Exporter transplants the scaffold into target repositories at a pinned commit',
    ],
    techStack: ['Python', 'Bash', 'Claude Code', 'Codex', 'MCP'],
  },
  {
    id: 'softaims',
    title: 'Software Engineer',
    company: 'Softaims',
    location: 'Lahore',
    startDate: 'May 2025',
    endDate: 'Present',
    type: 'full-time',
    achievements: [
      'Built Mailstation solo and scaled it to 200K+ emails/day across 1,000+ domains: campaign engine orchestrating KumoMTA and Amazon SES edge nodes, automated SPF/DKIM/DMARC lifecycle, Redis-locked warmup, MXToolbox blocklist checks, and bi-directional Salesforce sync',
      'Led engineering for TaxDrop: indexed comparables search so a California lookup fell from a 5.7s timeout to 43 ms, grew California coverage 26x to 5.34M parcels, and built the operator console for staff pricing tests and approvals [https://www.taxdrop.com/]',
      'Built Meridian voice onboarding end to end (NestJS + React Native): server-owned ElevenLabs slot-walk testable offline, scoped webhooks, compound idempotency with Postgres advisory locks, dual-enforced 20-minute billing cap, and post-call transcript reconciliation',
      'Built Bitely co-payment and network-discount billing, Stripe Connect pseudo-escrow payouts, live tracking, and ingredient-level GenAI allergen tagging across 10,000+ daily orders [https://www.bitely.com.au/]',
      'Built Instudi Playwright scrapers (10,000+ records/day from 50+ sources), a hybrid RAG recommender over 16,000+ scholarships (78% match satisfaction across 5,000+ students), and a counselor dashboard',
      'Built a LangChain deep-research agent framework, an LLM essay feedback system with runtime-configurable rubrics [https://engagemo.ai/], and a FastAPI/pandas ETL migration pipeline',
      'Interviewed and onboarded new engineers, mentoring them through initial production delivery',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'TypeScript',
      'Next.js',
      'PostgreSQL',
      'Redis',
      'Celery',
      'KumoMTA',
      'AWS',
      'Salesforce',
      'ElevenLabs',
      'LangChain',
      'OpenAI',
      'Playwright',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'ebryx',
    title: 'Associate Software Engineer',
    company: 'Ebryx Pvt Ltd',
    location: 'Lahore',
    href: 'https://www.invisily.com/',
    startDate: 'June 2024',
    endDate: 'April 2025',
    type: 'full-time',
    achievements: [
      'Scaled a C++ TLS WebSocket gateway from 200 to 5,000 concurrent clients by moving to non-blocking polling, pooling connections, batching Arena requests, and pre-allocating Arena memory at startup',
      'Stress-tested the gateway past production load and fixed rare failure paths, including a log-rotation race that removed a file between check and read and crashed a worker thread',
      'Built an auto-update migration system across major gateway versions during a move to multi-tenancy, and ported a ZTNA component from x86-64 Ubuntu Server to ARM (Raspberry Pi) for on-premises deployment',
      'Packaged the device profiling component as a standalone binary with Cython static compilation, and rewrote Python MySQL pooling with RAII context managers to eliminate connection leaks',
      'Moved policy evaluation from cron sweeps to an event-driven architecture across portal, controller, and MySQL, cutting redundant database load 29% in cProfile benchmarks',
      'Built a Kafka pipeline scoring network-agent risk for both ML training and live inference, migrated the core Python policy engine to OOP, and reduced SonarQube code smells by 37% (2,000+ LoC removed)',
    ],
    techStack: ['C++', 'Python', 'MySQL', 'Kafka', 'Cython', 'Linux', 'Docker'],
  },
  {
    id: 'active-takeoff',
    title: 'Software Engineer',
    company: 'Active Takeoff',
    location: 'remote',
    startDate: 'November 2023',
    endDate: 'April 2024',
    type: 'part-time',
    achievements: [
      'Wrote custom OCR tooling to extract tabular image data across hundreds of documents and load it into MySQL',
      'Indexed customer records in Elasticsearch for sub-millisecond search and integrated dynamic search into the frontend',
    ],
    techStack: ['Python', 'MySQL', 'Elasticsearch'],
  },
  {
    id: 'systems-limited',
    title: 'App Development Intern',
    company: 'Systems Limited',
    location: 'Lahore',
    startDate: 'July 2023',
    endDate: 'September 2023',
    type: 'internship',
    achievements: [
      'Built API endpoints linking PostgreSQL and an e-commerce platform with Azure AD authentication',
      'Containerized and deployed services with Docker and Kubernetes IaC inside an Azure DevOps pipeline',
    ],
    techStack: ['PostgreSQL', 'Docker', 'Azure'],
  },
  {
    id: 'pitb',
    title: 'Software Intern',
    company: 'Punjab Information Technology Board',
    location: 'Lahore',
    startDate: 'July 2022',
    endDate: 'August 2022',
    type: 'internship',
    achievements: [
      'Worked on a .NET government portal backend using Bcrypt hashing, JWT authentication, and automated Postman API tests',
      'Documented CI/CD improvements for deploying from GitHub Actions into an on-premises data center',
    ],
    techStack: ['PostgreSQL', 'Postman'],
  },
]

export default experienceData
