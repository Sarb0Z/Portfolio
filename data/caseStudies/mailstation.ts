import type { CaseStudy } from './types'

const mailstation: CaseStudy = {
  slug: 'mailstation',
  name: 'Mailstation',
  category: 'Systems & Infra',
  summary:
    'Built solo in about two months and scaled to 200K+ emails per day across 1,000+ sending domains using KumoMTA, Amazon SES, and Celery.',
  label: '200K+ emails/day',
  year: '2026',
  kind: 'Work',
  role: 'Sole developer',
  link: { href: '/blog/silent-integration-failure', text: 'Read the blocklist postmortem' },
  stack: [
    'Python',
    'FastAPI',
    'PostgreSQL',
    'Redis',
    'Celery',
    'KumoMTA',
    'Amazon SES',
    'React',
    'TypeScript',
  ],
  problem: [
    'The company wanted to replace Salesforce email tooling with self-hosted sending infrastructure to control deliverability across more than a thousand domains.',
    'Outgoing mail needed to leave from distributed edge servers while campaign managers worked in one dashboard tracking sends, bounces, replies, and domain health. Provisioning DNS for a new domain previously took hours by hand.',
  ],
  built: [
    {
      title: 'Multi-channel campaign engine',
      text: 'Scheduling, send windows, A/B tests, and threaded follow-ups routed through KumoMTA, Amazon SES, or Gmail, with full delivery state tracking per message.',
    },
    {
      title: 'KumoMTA edge node daemon',
      text: 'Wrote a Python agent deployed across multi-region VPS nodes that polls the control plane every 5 seconds, submits messages locally, tails mail logs, and reports delivery events back.',
    },
    {
      title: 'Bulk SPF, DKIM, and DMARC automation',
      text: 'Generated, published, and checked DNS records across domains in bulk with daily verification and explicit handling for partial failures.',
    },
    {
      title: 'Warmup scheduling and blocklist monitoring',
      text: 'Stepped daily send limits per domain, wrapped warmup cycles in Redis locks to prevent concurrent overlap, and ran recurring MXToolbox blocklist checks.',
    },
    {
      title: 'Bi-directional Salesforce sync',
      text: 'Synced leads, contacts, opportunities, tasks, and events in the background, feeding a sales productivity dashboard.',
    },
  ],
  decisions: [
    {
      choice: 'Build warmup and edge delivery instead of UI polish',
      reason:
        'Inbox placement depended far more on sender reputation, warmup pacing, and MTA configuration than on dashboard features, so those got the bulk of engineering time.',
    },
    {
      choice: 'Centralize state in one Postgres control plane',
      reason:
        'Mail leaves from distributed VPS nodes across regions, but keeping campaign state and send logs in a single Postgres database keeps debugging and reporting straightforward.',
    },
    {
      choice: 'Alert on missing check results, not only thrown errors',
      reason:
        'Two of four DNS blocklist checks once failed silently for days while the other two kept passing. The audit log had the failure data, but nothing was watching for stale or missing checks.',
    },
  ],
  result: [
    'Scaled to 200K+ emails per day across 1,000+ domains.',
    'Beat the previous Salesforce email tool on campaign response rates.',
    'Cut new-domain onboarding from hours of manual DNS edits to minutes.',
    'Roughly 131K lines of code built solo, from edge node daemon to React dashboards.',
  ],
  system: {
    flow: `dash[Dashboard] --> api[Control plane]
crm[Salesforce] <--> api
api --> dns[DNS records]
api --> queue[Celery workers]
queue --> node[KumoMTA nodes]
queue --> ses[Amazon SES]
node --> inbox[Inboxes]
ses --> inbox
inbox --> log[(Send log)]`,
    steps: [
      {
        title: 'Plan',
        text: 'Campaigns are configured in the dashboard using contacts synced with Salesforce.',
        path: ['dash>api', 'crm>api'],
      },
      {
        title: 'Provision',
        text: 'Sending domains get automated SPF, DKIM, and DMARC records and daily warmup caps.',
        path: ['api>dns'],
      },
      {
        title: 'Dispatch',
        text: 'Celery workers route messages to KumoMTA edge nodes or Amazon SES inside each campaign send window.',
        path: ['api>queue', 'queue>node', 'queue>ses', 'node>inbox', 'ses>inbox'],
      },
      {
        title: 'Track',
        text: 'Deliveries, bounces, and replies feed back into a central send log read by every dashboard.',
        path: ['inbox>log'],
      },
    ],
  },
}

export default mailstation
