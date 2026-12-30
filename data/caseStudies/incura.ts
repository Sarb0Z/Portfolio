import type { CaseStudy } from './types'

const incura: CaseStudy = {
  slug: 'incura',
  name: 'Incura',
  summary:
    'ClearClaim finds the money insurers owe medical practices and drafts the appeal, with an LLM layer that cannot cite what it did not read.',
  label: 'cite it or cut it',
  labelNote: 'the rule every LLM answer passes, enforced in code',
  year: '2026',
  kind: 'Work',
  featured: true,
  role: 'Founding Engineer',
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
    'Medical practices are often paid less than their contracts allow, and finding out means comparing what was billed, what the insurer paid and what the contract says, claim by claim.',
    'ClearClaim, Incura’s product, does that comparison, files each shortfall with its evidence and helps recover it. A language model is useful for explaining a finding or drafting an appeal, and dangerous if it makes up a dollar figure or a billing code.',
  ],
  built: [
    {
      title: 'The product, as its main engineer',
      text: 'A multi-tenant service that connects billing records, insurer payments and contract terms, turns each leak into a finding with evidence, and drives recovery and appeals.',
    },
    {
      title: 'An LLM layer with rules in code',
      text: 'Every citation must name a source that was retrieved. Dollar figures and billing codes must come from the practice’s own data. An answer that breaks a rule is refused.',
    },
    {
      title: 'A gate on every prompt',
      text: 'A fixed evaluation set runs against each new prompt. It cannot go live unless it scores at least as well as the one in use.',
    },
    {
      title: 'A provider boundary',
      text: 'The same calls run through OpenRouter or AWS Bedrock. Tokens and latency are recorded for each one, and no patient data goes into a log.',
    },
    {
      title: 'All of the infrastructure',
      text: 'The whole AWS setup is OpenTofu code, with staging, production and on-demand QA environments deployed from GitHub Actions without long-lived keys.',
    },
  ],
  decisions: [
    {
      choice: 'Check the output, whatever the prompt says',
      reason:
        'A prompt asks a model to behave. Code can refuse the answer when it doesn’t, and a practice can rely on that.',
    },
    {
      choice: 'Search by codes and keywords',
      reason:
        'Billing runs on exact codes. A search that returns the same sources for the same question is easier to test and to trust here than one that finds similar text.',
    },
    {
      choice: 'Write the infrastructure down first',
      reason:
        'With patient data, who can reach what should be readable in a review and impossible to change quietly.',
    },
  ],
  result: [
    'First engineer after the CEO, CTO and COO, and main engineer of the product.',
    'The LLM layer explains findings, drafts appeals and answers a practice’s questions from its own data.',
    'Staging, production and QA all come from the same reviewed code.',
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
        title: 'Compare',
        text: 'What was billed, what was paid and what the contract allows, claim by claim.',
        path: ['billing>audit', 'paid>audit', 'terms>audit'],
      },
      {
        title: 'File',
        text: 'Each shortfall becomes a finding that carries its evidence.',
        path: ['audit>finding'],
      },
      {
        title: 'Draft',
        text: 'A prompt that passed the evaluation gate explains the finding and drafts the appeal.',
        path: ['finding>llm', 'gate>llm'],
      },
      {
        title: 'Check',
        text: 'Citations, dollar figures and billing codes are checked against their sources before anyone sees them.',
        path: ['llm>rules', 'rules>appeal'],
      },
    ],
  },
}

export default incura
