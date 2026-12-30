import type { CaseStudy } from './types'

const mailstation: CaseStudy = {
  slug: 'mailstation',
  name: 'Mailstation',
  summary:
    'An email platform built solo in about two months and scaled to 200K+ emails a day across 1,000+ domains.',
  label: '200K+ / day',
  labelNote: 'emails sent across 1,000+ domains',
  year: '2026',
  kind: 'Work',
  featured: true,
  role: 'Sole developer',
  link: { href: '/blog/silent-integration-failure', text: 'Read a postmortem from it' },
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
    'The company paid for Salesforce email and wanted its own sending infrastructure, with control over deliverability across more than a thousand domains.',
    'Mail has to leave from many servers to land in inboxes, but the people running campaigns need one place that knows what was sent, what bounced and who replied. Bringing a new domain online took hours of DNS work by hand.',
  ],
  built: [
    {
      title: 'A campaign engine',
      text: 'Scheduling, send windows, A/B tests and threaded follow-ups, sent through KumoMTA, Amazon SES or Gmail, with every message tracked from queued to delivered or bounced.',
    },
    {
      title: 'An agent on every sending node',
      text: 'I wrote a Python daemon for the KumoMTA servers, spread over several regions. It took work from the control plane every 5 seconds, sent it locally, read the mail logs and reported back.',
    },
    {
      title: 'Domains that set themselves up',
      text: 'SPF, DKIM and DMARC records were generated, published and checked daily, in bulk, with partial failures handled.',
    },
    {
      title: 'Warmup and reputation',
      text: 'Daily limits rose in steps, warmup cycles took a Redis lock so two never overlapped, and blocklists were watched for every domain.',
    },
    {
      title: 'Salesforce in both directions',
      text: 'Leads, contacts, opportunities, tasks and events synced in the background, and fed a productivity dashboard for the sales team.',
    },
  ],
  decisions: [
    {
      choice: 'One brain, many senders',
      reason:
        'Sending is spread across regions, but state lives in one Postgres database. Any question about a campaign has one place to look.',
    },
    {
      choice: 'Own the reputation layer',
      reason:
        'Warmup and the sending nodes moved deliverability more than anything in the interface did. Those were the two parts worth building rather than renting.',
    },
    {
      choice: 'Alert when behaviour drifts',
      reason:
        'Two of four blocklist checks once failed for days without an error. The audit trail had it all and nothing was reading it.',
    },
  ],
  result: [
    '200K+ emails a day across 1,000+ domains.',
    'Better campaign response rates than the Salesforce tool it replaced.',
    'Adding a domain went from hours of manual work to minutes.',
    'About 131K lines of code, from the node agent to the dashboards.',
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
        text: 'A campaign is built in the dashboard from contacts that stay in step with Salesforce.',
        path: ['dash>api', 'crm>api'],
      },
      {
        title: 'Prepare',
        text: 'Each sending domain gets its SPF, DKIM and DMARC records, and a warmup limit for the day.',
        path: ['api>dns'],
      },
      {
        title: 'Send',
        text: 'Workers hand each message to a KumoMTA node or to Amazon SES, inside its send window.',
        path: ['api>queue', 'queue>node', 'queue>ses', 'node>inbox', 'ses>inbox'],
      },
      {
        title: 'Report',
        text: 'Deliveries and bounces flow back into one log, which every dashboard reads.',
        path: ['inbox>log'],
      },
    ],
  },
}

export default mailstation
