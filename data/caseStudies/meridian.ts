import type { CaseStudy } from './types'

const meridian: CaseStudy = {
  slug: 'meridian',
  name: 'Meridian',
  category: 'AI & Voice',
  summary:
    'Built an ElevenLabs voice onboarding interview end to end across NestJS and React Native, with server-owned state, offline replay tests, and exactly-once writes.',
  label: 'Exactly-once voice state',
  year: '2026',
  kind: 'Work',
  role: 'Sole developer of the voice feature',
  stack: [
    'TypeScript',
    'NestJS',
    'PostgreSQL',
    'Redis',
    'ElevenLabs',
    'React Native',
    'Expo',
    'Prisma',
  ],
  problem: [
    'Meridian calculates real hourly profitability for small service businesses. Collecting overhead, roles, rates, services, and pricing through long forms caused heavy drop-off.',
    'A voice interview lowers friction for owners but introduces reliability issues: letting an LLM track multi-turn interview state leads to skipped or duplicated questions and makes automated testing difficult without live calls.',
  ],
  built: [
    {
      title: 'Server-owned slot-walk state machine',
      text: 'The NestJS backend tracks every unfilled field and returns the single next question to speak, keeping the ElevenLabs agent stateless across turns.',
    },
    {
      title: 'Compound idempotency and Postgres advisory locks',
      text: 'Keyed writes on session ID, tool-call ID, and payload hash inside the caller transaction. Serialized concurrent tool calls per session with Postgres advisory locks and bounded retries.',
    },
    {
      title: 'Scoped webhooks and rate throttling',
      text: 'Protected agent tool endpoints with scoped tokens, signed webhooks, and per-session throttling.',
    },
    {
      title: 'Dual-enforced 20-minute call cap',
      text: 'ElevenLabs pricing jumps 2.5x past 20 minutes. Both the mobile client and backend enforce cutoff timers so sessions cannot silently cross the billing cliff.',
    },
    {
      title: 'Post-call transcript reconciliation',
      text: 'Reconciles eight extracted financial figures from each call transcript against the values persisted in Postgres.',
    },
  ],
  decisions: [
    {
      choice: 'Keep interview state on the server, not in the LLM context',
      reason:
        'Moving question selection into a deterministic slot-walk means the entire interview flow can be replayed in automated tests without a microphone or live voice session.',
    },
    {
      choice: 'Hash tool-call payloads alongside the call ID',
      reason:
        'Some models reuse a single tool-call ID across two distinct invocations. Deduplicating on ID alone would silently drop the second write.',
    },
    {
      choice: 'Derive overhead percentages instead of asking for them',
      reason:
        'Owners reliably know revenue and expenses in dollars, not percentage allocations. Collecting raw figures and computing shares server-side avoids guesswork and bad inputs.',
    },
  ],
  result: [
    'Full interview script is deterministically testable offline without live calls.',
    'Retried or concurrent tool calls cannot duplicate or silently drop captured values.',
    'Client and server timers prevent calls from crossing the vendor 2.5x billing threshold.',
  ],
  system: {
    flow: `owner[Owner] --> agent[Voice agent]
agent --> tools[Tool calls]
tools --> server[Interview server]
server --> agent
server --> ledger[(Ledger)]
ledger --> profile[Business profile]
server --> app[Mobile app]`,
    steps: [
      {
        title: 'Capture',
        text: 'The owner responds aloud and the voice agent emits a structured tool call.',
        path: ['owner>agent', 'agent>tools'],
      },
      {
        title: 'Persist',
        text: 'Under an advisory lock, the server validates and saves the value once with its idempotency ledger entry in the same transaction.',
        path: ['tools>server', 'server>ledger', 'ledger>profile'],
      },
      {
        title: 'Advance',
        text: 'The slot-walk picks the next missing field and returns one question for the agent to speak.',
        path: ['server>agent', 'agent'],
      },
      {
        title: 'Sync UI',
        text: 'Captured figures stream to the React Native screen while the call is active.',
        path: ['server>app'],
      },
    ],
  },
}

export default meridian
