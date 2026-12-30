import type { CaseStudy } from './types'

const colloidSwarm: CaseStudy = {
  slug: 'colloid-swarm',
  name: 'Colloid Swarm',
  category: 'Systems & Infra',
  summary:
    'Open-source multi-agent development scaffold adopted by ~50 engineers, with one canonical layer across four AI coding hosts and independent hostile review.',
  label: '~50 engineers',
  year: '2026',
  kind: 'Open source',
  role: 'Author and maintainer',
  link: { href: 'https://github.com/Sarb0Z/colloid-swarm', text: 'View on GitHub' },
  stack: ['Python', 'Bash', 'MCP', 'Claude Code', 'Codex', 'Kimi', 'GitHub Copilot'],
  problem: [
    'Every coding agent expects its own layout for instructions, skills, review rules, and MCP tools. Teams using multiple tools end up maintaining diverging copies.',
    'Asking the same agent session that wrote a change to review it also produces rubber-stamp approvals.',
  ],
  built: [
    {
      title: 'Canonical core with thin host adapters',
      text: 'Centralized instructions, skills, hook policies, and the MCP server registry in one source directory with generated thin adapters for Claude Code, Codex, Kimi, and GitHub Copilot.',
    },
    {
      title: 'Seven scoped agent personas',
      text: 'Defined explorer, implementer, reviewer, QA verifier, researcher, mechanic, and learning reporter roles, each granted only the tools and context it needs.',
    },
    {
      title: 'Three-tier cost routing',
      text: 'Routes bounded implementation work to cheaper capable models while reserving top-tier models for planning, architecture, and hard debugging.',
    },
    {
      title: 'Pinned repository exporter',
      text: 'Transplants the scaffold into target repositories at a pinned commit and refuses non-empty destinations to prevent overwriting existing files.',
    },
  ],
  decisions: [
    {
      choice: 'Isolate code review in a separate agent',
      reason:
        'A fresh reviewer receiving only the request, plan, and diff catches issues the authoring session rationalizes away. Separating implementation and review produced the biggest quality gain.',
    },
    {
      choice: 'Enforce policy via hooks instead of prose',
      reason:
        'Long sessions drop system-prompt rules as context fills up. Deterministic hook scripts run on every tool call and block violations directly.',
    },
    {
      choice: 'Benchmark the reviewer against real repo history',
      reason:
        'A Python replay harness runs the review agent against historical states of real repositories to measure recall and prevent silent prompt regressions.',
    },
  ],
  result: [
    'Adopted company-wide as the standard coding-agent scaffold for roughly 50 engineers.',
    'Open source on GitHub and installable into any repository at a pinned commit.',
  ],
  system: {
    flow: `ask[Request] --> lead[Lead agent]
core[Shared core] --> lead
lead --> scout[Explorer]
lead --> impl[Implementer]
impl --> qa[QA verifier]
impl --> review[Reviewer]
qa --> done[Merged change]
review --> done`,
    steps: [
      {
        title: 'Load',
        text: 'Any supported host loads the same canonical instructions, skills, and hook policies.',
        path: ['core>lead', 'ask>lead'],
      },
      {
        title: 'Delegate',
        text: 'The lead plans the work, sends an explorer to gather context, and assigns a bounded slice to an implementer.',
        path: ['lead>scout', 'lead>impl'],
      },
      {
        title: 'Verify',
        text: 'QA runs real executable checks while an independent reviewer inspects the diff against the plan.',
        path: ['impl>qa', 'impl>review'],
      },
      {
        title: 'Integrate',
        text: 'Changes land after both QA and review pass.',
        path: ['qa>done', 'review>done'],
      },
    ],
  },
}

export default colloidSwarm
