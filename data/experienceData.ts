import { TechStack } from '@/components/techStack'

// Experience type determines UI styling (badge color, card accent, icon)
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
  location: string // City, Country or "Remote" or "Online"
  href?: string // Company/project link
  startDate: string // e.g., "April 2025"
  endDate?: string // e.g., "Present" or "December 2024"
  type: ExperienceType // Drives UI styling
  achievements: string[] // Bullet points (with optional [link] syntax)
  techStack: TechStack[] // Technologies used
}

// Type-to-label mapping used by the timeline UI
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
    label: 'Personal Project',
  },
  'open-source': {
    label: 'Open Source',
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
    location: 'Remote',
    startDate: 'August 2026',
    endDate: 'Present',
    type: 'part-time',
    achievements: [
      'First employee after the CEO, CTO and COO. Built ClearClaim as its main engineer: it audits what a medical practice billed against what insurers paid and its contracts allow, files each shortfall with evidence, and drives recovery and appeals',
      'Built the LLM layer over Claude through OpenRouter and AWS Bedrock: an evaluation gate blocks any prompt that scores below the active one, and guardrails in code tie every citation to a retrieved source and every dollar figure to the practice data',
      'Built all of the AWS infrastructure in OpenTofu, with staging, production and on-demand QA environments deployed from GitHub Actions over OIDC with no long-lived keys',
    ],
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'NextJS', 'AWS', 'OpenTofu'],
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
      'Portable multi-agent development scaffold, adopted as the company-wide engineering harness for roughly 50 engineers',
      'Seven delegating personas (explorer, implementer, reviewer, QA verifier, researcher, mechanic, learning reporter) route work across three cost and capability tiers, holding planning and architecture at the top tier',
      'Hostile review runs as an independent gate rather than self-assessment by the implementer',
      'Canonical instructions, skills, hook policies, and the MCP server registry live in one engine-neutral layer with thin adapters for Claude Code, Codex, Kimi, and GitHub Copilot, so a change lands once instead of once per host',
      'An exporter transplants the scaffold into a target repository at a pinned commit [https://github.com/Sarb0Z/colloid-swarm]',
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
      'Architected and delivered an enterprise email infrastructure platform, solo, that scaled to 200K+ emails/day across 1,000+ domains: a multi-channel campaign engine orchestrating KumoMTA and Amazon SES edge nodes with A/B testing, threaded follow-ups, and real-time delivery state tracking',
      'Automated the DNS lifecycle (SPF/DMARC/DKIM), deployed edge agent daemons across multi-region VPS nodes, and built deliverability automation: graduated warmup scheduling with Redis-locked cycles, MXToolbox blacklist monitoring, and bi-directional Salesforce sync',
      'Led engineering for TaxDrop, a US property-tax appeal service: indexed the comparables search so a California lookup went from a 5.7 second timeout to 43 ms, grew California coverage 26x to 5.34M parcels, and built the operator console where staff test and publish pricing rules without a developer [https://www.taxdrop.com/]',
      'Built the voice onboarding module of Meridian, a service-business profitability platform: an ElevenLabs Conversational AI agent runs a spoken discovery interview while the backend keeps conversation state in a slot-walk, so the whole interview script replays offline without a live call',
      "Secured the agent tool calls with scoped tokens, signed webhooks, and per-session throttling; guaranteed exactly-once writes with a compound idempotency key (session, tool-call ID, body hash) recorded inside the caller's transaction; serialized concurrent tool calls with a Postgres advisory-lock namespace and bounded retries",
      'Revamped a food delivery and restaurant management platform: institutional co-payment and network discount workflows, pseudo-escrow payment distribution across vendors with milestone-based pricing, recurring and one-time billing across license tiers, real-time delivery tracking, and GenAI-powered allergen/dietary tagging [https://app.bitely.com.au/]',
      'Built Playwright scraping infrastructure collecting college information from 50+ sources, processing over 10,000 records daily, feeding a NextJS recommendation system on RAG and OpenAI embeddings that matches student profiles to scholarships and colleges',
      'Architected an extensible deep research agent framework on LangChain with plug-and-play agentic workflows for internal domain-specific research tools',
      'Engineered an LLM-powered essay feedback system with tool-based writing coach agents and a prompt management system that updates at runtime from teacher guidance, rubrics, and sample references [https://engagemo.ai/]',
      'Engineered an ETL pipeline with NumPy and Pandas in a FastAPI backend for data transformation and validation across database migrations',
      'Interviewed and onboarded new hires, then led their ramp-up on new project work and technical delivery',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'TypeScript',
      'NextJS',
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
      'Scaled a C++ gateway from 200 to 5,000 concurrent TLS WebSocket clients by replacing blocking polling with non-blocking polling, pooling connections, batching Arena requests, and initializing Arena memory up front',
      'Stress-tested the gateway under extreme load and fixed the failure paths normal traffic never exposed, including a log-rotation race that removed a file between check and read and crashed a worker thread',
      'Engineered an auto-update migration system for the gateway that carried it across significantly different software versions during the move to a multi-tenancy architecture',
      'Ported a ZTNA gateway component from x86-64 Ubuntu Server to ARM (Raspberry Pi), enabling a self-contained on-premises deployment for a client',
      'Packaged the device profiling component as a standalone application for Ubuntu Server, removing runtime dependencies with Cython static compilation',
      "Rewrote MySQL connection pooling with RAII patterns using Python's ContextManager, ending pool exhaustion from unclosed connections in complex and exception-handling flows",
      'Re-architected policy evaluation from a cron job to an event-driven model across the web portal, controller, and MySQL database, cutting redundant computation and database load 29% on cProfile benchmarks',
      'Implemented a Kafka data pipeline that dynamically assesses risk scores for network agents, feeding ML models that analyze access patterns for both training and live inference',
      'Translated the core Python policy engine, the central decision-maker of the microservices architecture, from a functional to an object-oriented paradigm, interacting across Web, Desktop, Mobile, MFA, DB, and IoT components',
      'Refactored the codebase on SonarQube feedback, removing over 2,000 LoC and reducing code smells by 37%',
    ],
    techStack: ['C++', 'Python', 'MySQL', 'Kafka', 'Cython', 'Linux', 'Docker'],
  },
  {
    id: 'active-takeoff',
    title: 'Software Engineer',
    company: 'Active Takeoff',
    location: 'Remote',
    startDate: 'November 2023',
    endDate: 'April 2024',
    type: 'part-time',
    achievements: [
      'Wrote custom optical character recognition software to parse tabular image data across hundreds of documents and loaded it into MySQL for enriched modeling',
      'Indexed customer data in Elasticsearch for sub-millisecond search, optimized the data representation for retrieval with image querying, and integrated a dynamic search function into the existing frontend',
    ],
    techStack: ['Python', 'MySQL', 'ElasticSearch'],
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
      'Designed and developed API functionality between a PostgreSQL database and an e-commerce platform, with secure user authentication through Azure AD',
      'Containerized and orchestrated the platform to cloud environments with Docker and Kubernetes IaC as part of the Azure DevOps pipeline',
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
      'Collaborated on the .NET backend for a government portal, with Bcrypt encryption, JWT authentication, and automated API tests in Postman',
      "Researched and optimized an architecture to streamline the GitHub Actions CI/CD pipeline to the client's in-house data center",
    ],
    techStack: ['PostgreSQL', 'Postman'],
  },
]

export default experienceData
