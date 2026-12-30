import type { CaseStudy } from './types'

const bitely: CaseStudy = {
  slug: 'bitely',
  name: 'Bitely',
  summary:
    'An Australian meal marketplace where one order can have two payers, with 10,000+ daily orders across 200+ restaurants.',
  label: '10,000+ / day',
  labelNote: 'orders across 200+ restaurants',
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
    'Bitely connects local kitchens with people who order meals regularly, many of them on Australian disability or home care funding. The customer pays part of an order and their care provider is invoiced for the rest.',
    'So one order has to be split between two payers, paid out to several vendors, delivered on time, and labelled correctly for someone with an allergy.',
  ],
  built: [
    {
      title: 'Co-payment and discounts',
      text: 'Institutional co-payment and network discount workflows, with recurring and one-time billing across several licence tiers.',
    },
    {
      title: 'Payouts that wait',
      text: 'A pseudo-escrow on Stripe Connect held the money and paid vendors as milestones were met.',
    },
    {
      title: 'Allergen and diet tagging',
      text: 'Recipes were broken down into ingredients and tagged with GenAI, which cut vendor support tickets by 35%.',
    },
    {
      title: 'Live delivery tracking',
      text: 'Customers followed an order in real time, with updates in under a second.',
    },
    {
      title: 'The cloud setup, as code',
      text: 'I put the Google Cloud and Firebase staging environment, CI/CD, uptime checks, alerts and audit logs into OpenTofu.',
    },
  ],
  decisions: [
    {
      choice: 'Hold the money until the work is done',
      reason:
        'With several vendors on one platform, paying on milestones ties each payout to something that has already happened.',
    },
    {
      choice: 'Tag the ingredient, then the meal',
      reason:
        'An allergen in a sauce is an allergen in the dish. Working up from ingredients is how it gets there without anyone remembering to add it.',
    },
    {
      choice: 'Alerts live in the repository',
      reason:
        'A monitor somebody clicked together can vanish the same way. In code, removing one is a change somebody has to approve.',
    },
  ],
  result: [
    '10,000+ daily orders across 200+ restaurants.',
    '35% fewer vendor support tickets after allergen tagging.',
    'Staging and production monitoring can be rebuilt from the repository.',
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
        title: 'List',
        text: 'A kitchen adds a recipe, and its allergens and diet tags are worked out from the ingredients.',
        path: ['kitchen>tags', 'tags>menu'],
      },
      {
        title: 'Order',
        text: 'A customer orders and pays their share. Their care provider is invoiced for the rest.',
        path: ['menu>order', 'customer>order', 'order>split', 'split>care'],
      },
      {
        title: 'Deliver',
        text: 'The order is tracked live from the kitchen to the door.',
        path: ['order>track'],
      },
      {
        title: 'Settle',
        text: 'Vendors are paid from the held funds as milestones are met.',
        path: ['split>hold', 'hold>vendor'],
      },
    ],
  },
}

export default bitely
