import type { CaseStudy } from './types'

const invisily: CaseStudy = {
  slug: 'invisily',
  name: 'Invisily',
  category: 'Systems & Infra',
  summary:
    'Scaled a C++ zero-trust TLS WebSocket gateway from 200 to 5,000 concurrent clients and replaced cron-based policy sweeps with event-driven updates.',
  label: '200 → 5,000 TLS clients',
  year: '2024',
  kind: 'Work',
  role: 'Associate Software Engineer, Ebryx',
  link: { href: 'https://www.invisily.com/', text: 'invisily.com' },
  stack: ['C++', 'Python', 'TLS', 'WebSocket', 'Kafka', 'MySQL', 'Cython', 'Linux'],
  problem: [
    'Invisily is a zero-trust network access platform. Devices reach private applications only through a gateway that enforces per-device access policies.',
    'When I joined, the C++ gateway topped out at roughly 200 concurrent clients. Policy updates waited on a cron job that swept every record on each tick. Moving from single-tenant installs to a multi-tenant service exposed both bottlenecks at once.',
  ],
  built: [
    {
      title: 'Non-blocking TLS WebSocket gateway',
      text: 'Replaced blocking polling with non-blocking I/O, pooled database and upstream connections, batched Arena requests, and pre-allocated Arena memory before accepting traffic.',
    },
    {
      title: 'Load testing and log-rotation race fix',
      text: 'Stress-tested the gateway well past production load to catch rare failure paths, including a race where log rotation removed a file between existence check and read, crashing a worker thread.',
    },
    {
      title: 'Event-driven policy evaluation',
      text: 'Replaced the scheduled sweep with events propagated across the web portal, controller, and MySQL database whenever a policy changes.',
    },
    {
      title: 'Kafka risk-scoring pipeline',
      text: 'Streamed packet-level device telemetry through Kafka into models scoring users, services, and devices, using the same pipeline for training and live inference.',
    },
    {
      title: 'ARM and Solaris ports',
      text: 'Ported a gateway component from x86-64 Ubuntu Server to ARM (Raspberry Pi) for on-premises client hardware, and ported the C++ client to Solaris for a bank deployment.',
    },
  ],
  decisions: [
    {
      choice: 'Pre-allocate Arena memory at startup',
      reason:
        'When thousands of clients reconnect after a network blip, allocating per connection adds latency and fragmentation right when the gateway is already under peak load.',
    },
    {
      choice: 'Scope policy pushes to affected devices',
      reason:
        'Connected clients include phones and low-power IoT devices. Pushing only the rules that apply to a device cuts unnecessary bandwidth and CPU work on both ends.',
    },
    {
      choice: 'Verify undocumented Solaris tunnelling behavior',
      reason:
        'The platform documentation did not match how the Solaris tunnelling APIs behaved in practice. I ran targeted probes on the target OS and built against the observed behavior.',
    },
  ],
  result: [
    'Scaled concurrent TLS WebSocket capacity from 200 to 5,000 clients per gateway.',
    'Cut redundant database load 29% (measured in cProfile) by replacing cron sweeps with events.',
    'Shipped the Solaris C++ client, unblocking a bank deployment.',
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
        text: 'Devices open persistent TLS WebSocket connections handled with non-blocking polling.',
        path: ['user>gateway'],
      },
      {
        title: 'Stream',
        text: 'Packet-level device telemetry flows over Kafka to risk-scoring models.',
        path: ['gateway>kafka', 'kafka>risk'],
      },
      {
        title: 'Evaluate',
        text: 'Model scores and admin portal edits both trigger event-driven policy evaluation.',
        path: ['risk>policy', 'portal>policy'],
      },
      {
        title: 'Enforce',
        text: 'Updated rules are sent only to matching devices, and the gateway enforces access to private apps.',
        path: ['policy>rules', 'gateway>app'],
      },
    ],
  },
}

export default invisily
