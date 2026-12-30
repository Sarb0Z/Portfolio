import type { CaseStudy } from './types'

const raviTravels: CaseStudy = {
  slug: 'ravi-travels',
  name: 'Ravi Travels',
  category: 'Product Backends',
  summary:
    'Built a travel marketplace for tourists, guides, and agencies using PostGIS geospatial search, one shared GraphQL contract across web and mobile, and Redis-backed chat.',
  label: 'PostGIS + GraphQL',
  year: '2025',
  kind: 'Personal',
  stack: [
    'TypeScript',
    'NestJS',
    'GraphQL',
    'Next.js',
    'Expo',
    'Prisma',
    'PostGIS',
    'Redis',
    'Terraform',
  ],
  problem: [
    'Independent tour guides rely largely on word of mouth, making it hard for travelers to find verified local guides nearby.',
    'Ravi Travels supports direct trip bookings as well as custom trip requests where guides submit bids, requiring distance search, shared web/mobile API contracts, and live booking chat.',
  ],
  built: [
    {
      title: 'PostGIS radius and distance search',
      text: 'Stores a geography column kept in sync with coordinates via a database trigger, letting PostGIS filter by radius and rank results by distance.',
    },
    {
      title: 'Direct booking and custom trip bids',
      text: 'Supports instant or approval-based bookings for listed trips, plus custom trip requests where guides and agencies submit competing offers.',
    },
    {
      title: 'Schema-first GraphQL contract',
      text: 'Generates TypeScript types for the NestJS API, Next.js web app, and Expo mobile app from one shared GraphQL schema.',
    },
    {
      title: 'Per-booking Redis GraphQL chat',
      text: 'Creates an isolated chat room for each booking, fan-out powered by GraphQL subscriptions over Redis.',
    },
  ],
  decisions: [
    {
      choice: 'Keep geospatial indexing in PostGIS',
      reason:
        'Great-circle distance calculations are easy to get subtly wrong in application code and cannot leverage database indexes efficiently. PostGIS handles both accurately.',
    },
    {
      choice: 'Generate API and client types from one schema',
      reason:
        'With both web and mobile consuming the same backend, schema-first codegen turns breaking field renames into compile-time errors instead of runtime failures.',
    },
    {
      choice: 'Design milestone-based payment releases',
      reason:
        'Payments are structured to hold traveler funds and release on arrival, photo proof, or agreed date rather than settling everything upfront.',
    },
  ],
  result: [
    'API and web app run end to end with staging deployed via GitHub Actions.',
    'In progress: payout settlement flows are partially built and the Expo mobile app trails the web app.',
  ],
  system: {
    flow: `web[Web app] --> api[GraphQL API]
mobile[Mobile app] --> api
schema[Schema] --> api
api --> geo[(PostGIS)]
api --> redis[Redis]
redis --> chat[Chat, updates]`,
    steps: [
      {
        title: 'Codegen',
        text: 'One GraphQL schema generates shared types across the API, web, and mobile clients.',
        path: ['schema>api', 'web>api', 'mobile>api'],
      },
      {
        title: 'Query',
        text: 'PostGIS filters trips within radius and sorts nearest first using spatial indexes.',
        path: ['api>geo'],
      },
      {
        title: 'Message',
        text: 'Each booking provisions a real-time chat room synced via Redis subscriptions.',
        path: ['api>redis', 'redis>chat'],
      },
    ],
  },
}

export default raviTravels
