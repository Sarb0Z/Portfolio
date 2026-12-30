import type { CaseStudy } from './types'

const taxdrop: CaseStudy = {
  slug: 'taxdrop',
  name: 'TaxDrop',
  category: 'Product Backends',
  summary:
    'Fixed 30 to 60 second property-tax lookups over 31.2M parcels (California lookup from 5.7s timeout to 43 ms), expanded coverage 26x, and built an operator console.',
  label: '5.7s → 43ms',
  year: '2026',
  kind: 'Work',
  role: 'Lead engineer',
  link: { href: 'https://www.taxdrop.com/', text: 'taxdrop.com' },
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Stripe', 'Vercel'],
  problem: [
    'TaxDrop helps US homeowners across six states appeal property taxes by comparing county assessed values against similar nearby homes and recent sales.',
    'Address lookups were taking 30 to 60 seconds and timing out. Pricing constants were scattered across modules, making quote changes hard to explain, and non-engineering staff needed a developer for routine operations.',
  ],
  built: [
    {
      title: 'Indexed comparables search',
      text: 'Eliminated full-dataset scans across states when querying a single county. Adding targeted indexes took a California lookup from a 5.7 second timeout down to 43 ms.',
    },
    {
      title: 'Nightly locked county loader',
      text: 'Expanded production California coverage from 207K to 5.34M parcels inside a 31.2M-parcel dataset, loaded overnight one state at a time behind a lock.',
    },
    {
      title: 'Unified pricing ruleset with replay checks',
      text: 'Consolidated scattered pricing logic into one documented ruleset and validated the migration by replaying historical cases across every state before and after.',
    },
    {
      title: 'Operator console and approval queue',
      text: 'Built internal tooling for staff to review reports, look up customers, schedule county loads, and edit, test, and publish Texas pricing rules through an approval queue.',
    },
    {
      title: 'In-app Stripe checkout and disputes',
      text: 'Migrated Stripe checkout, refunds, and dispute handling out of a no-code tool into the main customer application.',
    },
  ],
  decisions: [
    {
      choice: 'Replay historical quotes before refactoring pricing',
      reason:
        'Even small formula cleanups can shift customer quotes silently. Replaying recorded inputs against old and new implementations surfaced every diff before release.',
    },
    {
      choice: 'Serialize county loads in a nightly locked window',
      reason:
        'Bulk ingests and live address lookups compete for the same Postgres I/O and locks. Restricting loads to one state at a time overnight keeps live latency predictable.',
    },
    {
      choice: 'Gate staff pricing edits behind dry-run and approval',
      reason:
        'Operators need to update Texas rules without filing tickets, so the console lets them preview diffs on real quotes and submit changes for approval before publishing.',
    },
  ],
  result: [
    'California lookup latency dropped from a 5.7s timeout to 43 ms (about 130x faster).',
    'Production California coverage grew 26x, from 207K to 5.34M parcels.',
    'Lookup test suite runtime fell from 7 minutes to 34 seconds.',
    'Staff handle reviews, customer lookups, county loads, and Texas pricing without developer intervention.',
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
        text: 'County parcel datasets ingest overnight, one state at a time, behind a lock.',
        path: ['county>loader', 'loader>parcels'],
      },
      {
        title: 'Query',
        text: 'An incoming address matches comparable properties inside the target county via Postgres indexes.',
        path: ['home>engine', 'parcels>engine'],
      },
      {
        title: 'Generate',
        text: 'After in-app Stripe checkout, the engine generates the appeal evidence report.',
        path: ['home>engine', 'engine>report'],
      },
      {
        title: 'Operate',
        text: 'Staff test Texas pricing rule changes in the console and publish them through an approval queue.',
        path: ['staff>queue', 'queue>rules', 'rules>engine'],
      },
    ],
  },
}

export default taxdrop
