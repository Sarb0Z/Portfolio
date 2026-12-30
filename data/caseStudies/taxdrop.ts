import type { CaseStudy } from './types'

const taxdrop: CaseStudy = {
  slug: 'taxdrop',
  name: 'TaxDrop',
  summary:
    'A US property-tax appeal service: a lookup that timed out at 5.7 seconds now returns in 43 ms, over 31.2 million parcels.',
  label: '5.7 s → 43 ms',
  labelNote: 'for a California lookup that used to time out',
  year: '2026',
  kind: 'Work',
  featured: true,
  role: 'Lead engineer',
  link: { href: 'https://www.taxdrop.com/', text: 'taxdrop.com' },
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Stripe', 'Vercel'],
  problem: [
    'TaxDrop helps US homeowners lower their property tax. An address goes in, and the engine compares the county’s assessed value with similar homes and recent sales to estimate what an appeal could save.',
    'Lookups took 30 to 60 seconds. Pricing numbers sat in several places, so nobody could say why an estimate had moved. And staff needed a developer for routine changes.',
  ],
  built: [
    {
      title: 'A fast comparables search',
      text: 'The search was scanning every state to answer a question about one county. I indexed it, and the lookup that had been cancelled at 5.7 seconds came back in 43 ms.',
    },
    {
      title: 'County data at scale',
      text: 'Production coverage in California grew from 207K to 5.34M parcels, inside a dataset of 31.2M that loads at night in a locked window, away from live traffic.',
    },
    {
      title: 'One pricing ruleset',
      text: 'Every pricing number moved into one documented set of rules, checked by replaying each state’s prices before and after.',
    },
    {
      title: 'An operator console',
      text: 'Staff review reports, look up customers, schedule county loads, and change, test and publish Texas pricing rules through an approval queue.',
    },
    {
      title: 'Payments in the customer app',
      text: 'Stripe checkout, refunds and disputes moved out of a no-code app and into TaxDrop’s own.',
    },
  ],
  decisions: [
    {
      choice: 'Replay before you refactor pricing',
      reason:
        'A pricing change that looks harmless can move real quotes. Replaying recorded cases shows exactly which ones move, before a customer sees it.',
    },
    {
      choice: 'One state at a time, at night',
      reason:
        'Bulk loads and customer lookups want the same database. A locked window keeps them from ever competing for it.',
    },
    {
      choice: 'Give staff the controls, with an approval step',
      reason:
        'The people who know the rules can change them. They try a change on real quotes first, and it goes through an approval queue before it counts.',
    },
  ],
  result: [
    'A California lookup went from a 5.7 second timeout to 43 ms, about 130 times faster.',
    'California coverage grew 26x, to 5.34M parcels.',
    'The lookup test suite went from 7 minutes to 34 seconds.',
    'Staff can run reviews, customer lookups, county loads and Texas pricing without a developer.',
  ],
  system: {
    flow: `county[County records] --> loader[Nightly loader]
loader --> parcels[(31.2M parcels)]
parcels --> engine[Savings engine]
home[Customer] --> engine
staff[Console] --> queue[Approval]
queue --> rules[Pricing]
rules --> engine
engine --> report[Evidence report]`,
    steps: [
      {
        title: 'Load',
        text: 'County records load overnight, one state at a time, behind a lock.',
        path: ['county>loader', 'loader>parcels'],
      },
      {
        title: 'Look up',
        text: 'An address comes in and the engine finds comparable homes in the right county, by index.',
        path: ['home>engine', 'parcels>engine'],
      },
      {
        title: 'Appeal',
        text: 'The customer pays in the app with Stripe, and the engine builds the evidence.',
        path: ['home>engine', 'engine>report'],
      },
      {
        title: 'Operate',
        text: 'Staff change a pricing rule in the console, test it, and publish it through an approval queue.',
        path: ['staff>queue', 'queue>rules', 'rules>engine'],
      },
    ],
  },
}

export default taxdrop
