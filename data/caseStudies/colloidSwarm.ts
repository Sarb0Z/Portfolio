import type { CaseStudy } from './types'

const colloidSwarm: CaseStudy = {
  slug: 'colloid-swarm',
  name: 'Colloid Swarm',
  summary:
    'An open-source scaffold for coding agents, used by about 50 engineers, where no agent gets to approve its own work.',
  label: '~50 engineers',
  labelNote: 'use it as their company-wide setup for coding agents',
  year: '2026',
  kind: 'Open source',
  role: 'Author',
  link: { href: 'https://github.com/Sarb0Z/colloid-swarm', text: 'View on GitHub' },
  stack: ['Python', 'Bash', 'MCP', 'Claude Code', 'Codex', 'Kimi', 'GitHub Copilot'],
  problem: [
    'Each coding agent wants its instructions, review rules and tool setup in its own format. A team using several of them keeps several copies, and the copies drift.',
    'And an agent asked to check its own work passes almost everything.',
  ],
  built: [
    {
      title: 'One core, thin adapters',
      text: 'Instructions, skills, hook policies and the tool registry live in one place. Claude Code, Codex, Kimi and GitHub Copilot each got a small adapter, so a change landed once.',
    },
    {
      title: 'Seven roles',
      text: 'Explorer, implementer, reviewer, QA verifier, researcher, mechanic and learning reporter hand work to each other, each with only the tools it needs.',
    },
    {
      title: 'Work routed by cost',
      text: 'A task goes to the cheapest of three tiers that can both do it and check it. Planning and architecture stay at the top.',
    },
    {
      title: 'An exporter',
      text: 'It copies the scaffold into another repository at a pinned commit and refuses a folder that isn’t empty.',
    },
  ],
  decisions: [
    {
      choice: 'Review is somebody else’s job',
      reason:
        'The reviewer is a separate agent. It gets the request, the plan and the change, and its job is to find what is wrong. Keeping that apart mattered more than any other rule.',
    },
    {
      choice: 'Policies run as hooks',
      reason:
        'An instruction can be forgotten halfway through a long session. A hook runs every time and can say no.',
    },
    {
      choice: 'Test the reviewer too',
      reason:
        'A Python tool replays the review agent against old states of real repositories, to see what it catches and what it misses.',
    },
  ],
  result: [
    'Adopted across the company as the standard setup for about 50 engineers.',
    'Public, and installable in any repository.',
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
        text: 'Whichever tool you use, the agent starts from the same instructions, skills and policies.',
        path: ['core>lead', 'ask>lead'],
      },
      {
        title: 'Delegate',
        text: 'The lead plans, sends an explorer to read, and gives a bounded task to an implementer.',
        path: ['lead>scout', 'lead>impl'],
      },
      {
        title: 'Challenge',
        text: 'One agent runs the result. Another reviews the change against what was asked for.',
        path: ['impl>qa', 'impl>review'],
      },
      {
        title: 'Merge',
        text: 'The change lands once both are satisfied.',
        path: ['qa>done', 'review>done'],
      },
    ],
  },
}

export default colloidSwarm
