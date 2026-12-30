import type { CaseStudy } from './types'

const remotejob: CaseStudy = {
  slug: 'remotejob',
  name: 'RemoteJob and DataScrapper',
  summary:
    'A nightly pipeline that finds companies hiring remote engineers, works out who to talk to, and never emails anyone twice by accident.',
  label: 'claim, then send',
  labelNote: 'every email is reserved in the database before it leaves',
  year: '2026',
  kind: 'Work',
  stack: [
    'Python',
    'FastAPI',
    'PostgreSQL',
    'Amazon SES',
    'SQS',
    'LangChain',
    'React',
    'Rails',
    'Sidekiq',
    'Puppeteer',
  ],
  problem: [
    'The best time to talk to a company is while it is hiring. Finding those companies by hand means reading job boards every day, and the list is stale by the time it is done.',
    'Automating it brings a harder problem. A process that sends email at night, on its own, has to survive a deploy, a crash or a dropped connection without sending the same person the same message twice.',
  ],
  built: [
    {
      title: 'A nightly run',
      text: 'Eleven source adapters share one contract. Each reads page by page, within a budget, and says whether it is healthy.',
    },
    {
      title: 'Classification',
      text: 'An LLM sorts each post, so the brokers and the companies far too large to help drop out early.',
    },
    {
      title: 'Research',
      text: 'DataScrapper, the companion app, keeps the prospect lists, checks that addresses are real and watches for new freelance work, on ten scheduled jobs.',
    },
    {
      title: 'A sending engine',
      text: 'Campaigns, follow-ups in the same thread, replies, bounces and unsubscribes, with a shared do-not-contact list and an audit trail.',
    },
    {
      title: 'Breakers',
      text: 'Sending pauses by itself at an 8% bounce rate, and stays paused until the evidence, or a person, says the cause is gone.',
    },
  ],
  decisions: [
    {
      choice: 'An unknown outcome is never retried',
      reason:
        'If the connection drops while a message is leaving, it may have arrived. The lead is held for a person, because a missed email costs less than a double one.',
    },
    {
      choice: 'Every night is a row in a table',
      reason:
        'A deploy at the wrong minute used to skip a night and nobody knew. Now each attempt is recorded, a missed night runs late, and silence raises an alarm.',
    },
    {
      choice: 'If it can’t be checked, the answer is no',
      reason:
        'A send needs the campaign, the domain, the account and the recipient to all allow it. A failed check counts as a refusal.',
    },
  ],
  result: [
    'The shortlist is ready every morning without anyone reading a job board.',
    'A second attempt at the same email fails in the database, before it can reach a mail server.',
  ],
  system: {
    flow: `boards[Job sources] --> run[Nightly run]
run --> sort[LLM classifier]
sort --> research[Company research]
research --> claim[Claim]
claim --> send[Amazon SES]
send --> events[Bounces, replies]
events --> breaker[Breakers]
breaker --> claim`,
    steps: [
      {
        title: 'Collect',
        text: 'Every night, one adapter per source reads new posts within its budget.',
        path: ['boards>run'],
      },
      {
        title: 'Choose',
        text: 'A classifier drops the wrong ones, and research finds the company and who to speak to.',
        path: ['run>sort', 'sort>research'],
      },
      {
        title: 'Claim',
        text: 'The email is reserved in Postgres, under a lock, after every limit is checked again.',
        path: ['research>claim'],
      },
      {
        title: 'Send',
        text: 'Only a claimed email goes out.',
        path: ['claim>send'],
      },
      {
        title: 'Listen',
        text: 'Bounces and complaints open a breaker, which refuses the next claim.',
        path: ['send>events', 'events>breaker', 'breaker>claim'],
      },
    ],
  },
}

export default remotejob
