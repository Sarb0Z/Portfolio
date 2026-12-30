import type { CaseStudy } from './types'

const bitely: CaseStudy = {
  slug: 'bitely',
  name: 'Bitely',
  category: 'Product Backends',
  summary:
    'Built split co-payment billing, Stripe Connect milestone payouts, GenAI allergen tagging, and OpenTofu GCP infrastructure for a 10,000+ daily-order meal marketplace.',
  label: '10,000+ orders/day',
  year: '2025',
  kind: 'Work',
  role: 'Software Engineer, Softaims',
  link: { href: 'https://www.bitely.com.au/', text: 'bitely.com.au' },
  stack: [
    'Firebase',
    'Google Cloud',
    'Stripe Connect',
    'NestJS',
    'OpenAI',
    'OpenTofu',
    'Cloud Build',
  ],
  problem: [
    'Bitely connects local kitchens with customers ordering meals regularly, many on Australian disability or home care funding where the customer pays one share and their care provider is invoiced for the rest.',
    'That required splitting single orders across two payers, holding vendor payouts until delivery milestones completed, providing live order tracking, and tagging allergens accurately from kitchen recipes.',
  ],
  built: [
    {
      title: 'Split co-payment and billing workflows',
      text: 'Implemented institutional co-payment and network discount flows supporting recurring and one-time billing across multiple licence tiers.',
    },
    {
      title: 'Milestone-gated Stripe Connect payouts',
      text: 'Built a pseudo-escrow workflow on Stripe Connect that holds order funds and releases payouts to vendors as fulfillment milestones complete.',
    },
    {
      title: 'Ingredient-level allergen and diet tagging',
      text: 'Decomposed kitchen recipes into ingredients and tagged allergens and diets with GenAI, reducing vendor support tickets by 35%.',
    },
    {
      title: 'Real-time delivery tracking',
      text: 'Added live order tracking delivering status updates to customers in under a second.',
    },
    {
      title: 'OpenTofu GCP and Firebase IaC',
      text: 'Codified the Google Cloud and Firebase staging environment, Cloud Build CI/CD, uptime checks, alerts, and audit logs in OpenTofu.',
    },
  ],
  decisions: [
    {
      choice: 'Tie vendor payouts to verified delivery milestones',
      reason:
        'With multiple restaurants fulfilling orders across one marketplace, holding funds until milestones clear keeps refunds and disputes aligned with what actually shipped.',
    },
    {
      choice: 'Derive meal allergens from ingredient lists',
      reason:
        'Allergens often hide inside sauces or dressings. Tagging at the ingredient level first and rolling up to the dish reduces missed flags compared to manual dish-level labeling.',
    },
    {
      choice: 'Manage monitoring and alerts in OpenTofu',
      reason:
        'Console-configured uptime checks drift and get deleted accidentally. Keeping them in version control ensures changes require review and staging matches production.',
    },
  ],
  result: [
    'Supports 10,000+ daily orders across 200+ restaurants.',
    'Cut vendor support tickets 35% after introducing automated allergen tagging.',
    'Staging infrastructure, CI/CD, and monitoring are reproducible from OpenTofu.',
  ],
  system: {
    flow: `kitchen[Kitchen] --> tags[Allergen tagging]
tags --> menu[Menu]
customer[Customer] --> order[Order]
menu --> order
order --> split[Payment split]
split --> care[Care provider]
split --> hold[Pseudo-escrow]
hold --> vendor[Vendor payout]
order --> track[Live tracking]`,
    steps: [
      {
        title: 'Publish',
        text: 'Kitchens submit recipes; allergens and diet tags are derived from their ingredients before listing.',
        path: ['kitchen>tags', 'tags>menu'],
      },
      {
        title: 'Order',
        text: 'Customers pay their share at checkout while the care provider is invoiced for the remainder.',
        path: ['menu>order', 'customer>order', 'order>split', 'split>care'],
      },
      {
        title: 'Track',
        text: 'Order status updates stream to the customer in under a second from kitchen to delivery.',
        path: ['order>track'],
      },
      {
        title: 'Settle',
        text: 'Stripe Connect releases held vendor funds as fulfillment milestones clear.',
        path: ['split>hold', 'hold>vendor'],
      },
    ],
  },
}

export default bitely
