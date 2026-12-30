import type { CaseStudy } from './types'

const raviTravels: CaseStudy = {
  slug: 'ravi-travels',
  name: 'Ravi Travels',
  summary:
    'A marketplace for tourists, independent guides and travel agencies, with location search on PostGIS and one GraphQL contract for web and mobile.',
  label: 'nearest first',
  labelNote: 'trip search by real distance, in the database',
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
    'Independent tour guides mostly find work by word of mouth. Tourists can’t tell who is good, or who is near where they are going.',
    'Ravi Travels lets a tourist book a trip, or post the trip they want and let guides and agencies make offers. That means search by place, booking, chat, reviews and payment that both sides can trust.',
  ],
  built: [
    {
      title: 'Search by distance',
      text: 'Every place has a geography column that a database trigger keeps in step with its coordinates. PostGIS filters by radius and sorts by distance.',
    },
    {
      title: 'Two ways to book',
      text: 'Book a listed trip at once or on request, or post a blueprint with dates and a budget and pick from the offers.',
    },
    {
      title: 'One contract for web and mobile',
      text: 'The GraphQL schema is written first. The API, the web app and the mobile app all generate their types from it.',
    },
    {
      title: 'Bookings that talk',
      text: 'Each booking has its own chat room, carried over GraphQL subscriptions and Redis.',
    },
  ],
  decisions: [
    {
      choice: 'Let the database do the geography',
      reason:
        'Distance on a globe is easy to get slightly wrong in application code. PostGIS has already got it right, and it can use an index.',
    },
    {
      choice: 'Schema before code',
      reason:
        'With two apps on one API, a renamed field should break a build. It should never reach somebody’s phone.',
    },
    {
      choice: 'Release payment in steps',
      reason:
        'The design holds a tourist’s money and releases it on arrival, photo proof or an agreed date, so neither side has to go first.',
    },
  ],
  result: [
    'The API and web app run end to end, with staging deployed from GitHub Actions.',
    'Still being built: payouts are partly in place, and the mobile app is behind the web app.',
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
        title: 'Agree',
        text: 'One GraphQL schema generates the types for the API and both apps.',
        path: ['schema>api', 'web>api', 'mobile>api'],
      },
      {
        title: 'Search',
        text: 'PostGIS finds the trips within reach and puts the nearest first.',
        path: ['api>geo'],
      },
      {
        title: 'Talk',
        text: 'A booking opens a chat room, and messages arrive live through Redis.',
        path: ['api>redis', 'redis>chat'],
      },
    ],
  },
}

export default raviTravels
