import type { CaseStudy } from './types'

const invisily: CaseStudy = {
  slug: 'invisily',
  name: 'Invisily',
  summary:
    'A zero-trust gateway taken from 200 to 5,000 concurrent TLS clients, and a policy engine moved from a cron job to events.',
  label: '200 → 5,000',
  labelNote: 'concurrent TLS clients on one C++ gateway',
  year: '2024',
  kind: 'Work',
  featured: true,
  role: 'Associate Software Engineer, Ebryx',
  link: { href: 'https://www.invisily.com/', text: 'invisily.com' },
  stack: ['C++', 'Python', 'TLS', 'WebSocket', 'Kafka', 'MySQL', 'Cython', 'Linux'],
  problem: [
    'Invisily is a zero-trust network access platform. A device reaches a private application only through a gateway, and only if a policy says so.',
    'The gateway topped out at about 200 clients. Policies were re-evaluated by a cron job, so a rule change waited for the next run and every run went over everything. And the product was moving from one installation per customer to a multi-tenant service, which made both problems worse.',
  ],
  built: [
    {
      title: 'A gateway that holds 5,000 clients',
      text: 'I replaced blocking polling with non-blocking polling, pooled connections, batched Arena requests and set up Arena memory before the first client connects.',
    },
    {
      title: 'The failures only load exposes',
      text: 'I stress-tested it well past normal traffic and fixed what broke. One was log rotation removing a file between a check and a read, which crashed a worker thread.',
    },
    {
      title: 'Policies that act on events',
      text: 'A policy change now fires an event across the web portal, the controller and the database, in place of the scheduled sweep.',
    },
    {
      title: 'Risk scores from live traffic',
      text: 'A Kafka pipeline carries packet-level device data to the models that score users, services and devices. The same pipeline feeds training and live inference.',
    },
    {
      title: 'Ports to ARM and Solaris',
      text: 'A gateway component moved from x86-64 to a Raspberry Pi so a client could run it on site, and the C++ client moved to Solaris for a bank.',
    },
  ],
  decisions: [
    {
      choice: 'Pay for memory at startup',
      reason:
        'Thousands of clients can reconnect at once. Allocating per connection puts the most work on the gateway at the moment it has the least to spare.',
    },
    {
      choice: 'Send new rules only to the devices they cover',
      reason:
        'Some of those devices are phones and small IoT boxes. Pushing every rule to every device is work the servers and the network can both do without.',
    },
    {
      choice: 'Test the tunnelling APIs, then believe them',
      reason:
        'The Solaris documentation was wrong. I worked out what the calls really did on the real system and built on that.',
    },
  ],
  result: [
    'The gateway went from 200 to 5,000 concurrent TLS WebSocket clients.',
    'Policy changes take effect as they happen, with 29% less database load measured in cProfile.',
    'The Solaris client shipped and unblocked the bank’s deployment.',
  ],
  system: {
    flow: `user[Device] --> gateway[C++ TLS gateway]
gateway --> app[Private app]
gateway --> kafka[Kafka]
kafka --> risk[Risk models]
risk --> policy[Policy engine]
portal[Admin portal] --> policy
policy --> rules[Rules per device]`,
    steps: [
      {
        title: 'Connect',
        text: 'A device opens a TLS WebSocket. Non-blocking polling lets one gateway hold thousands of them.',
        path: ['user>gateway'],
      },
      {
        title: 'Watch',
        text: 'Device data streams through Kafka to the models that score users, services and devices.',
        path: ['gateway>kafka', 'kafka>risk'],
      },
      {
        title: 'Decide',
        text: 'The scores feed the policy engine, and an edited policy reaches it as an event.',
        path: ['risk>policy', 'portal>policy'],
      },
      {
        title: 'Enforce',
        text: 'Only the devices a rule covers receive it, and the gateway lets them through or refuses.',
        path: ['policy>rules', 'gateway>app'],
      },
    ],
  },
}

export default invisily
