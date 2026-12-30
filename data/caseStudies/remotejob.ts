import type { CaseStudy } from './types'

const remotejob: CaseStudy = {
  slug: 'remotejob',
  name: 'RemoteJob and DataScrapper',
  category: 'Systems & Infra',
  summary:
    'Built a nightly hiring-signal ingestion and outbound email pipeline with 11 source adapters, Postgres claim locks preventing duplicate sends, and automatic bounce breakers.',
  label: 'Postgres claim locks',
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
    'Tracking companies actively hiring remote engineers by hand meant checking a dozen boards daily and working off stale lists.',
    'Automating outbound emails on a nightly schedule carries a sharp failure mode: deploys, crashes, or dropped SMTP/API connections must never send duplicate emails to the same prospect.',
  ],
  built: [
    {
      title: '11-adapter nightly ingestion pipeline',
      text: 'Implemented eleven job-source adapters behind one interface, each paginating within an explicit request budget and reporting its own health status.',
    },
    {
      title: 'LLM role and company classifier',
      text: 'Filters incoming posts automatically so staffing brokers and mismatched company sizes drop out before research begins.',
    },
    {
      title: 'DataScrapper research companion',
      text: 'Rails and Sidekiq app managing prospect lists, verifying email addresses, and monitoring freelance postings across ten scheduled jobs.',
    },
    {
      title: 'Transactional send-claim engine',
      text: 'Manages threaded follow-ups, replies, bounces, unsubscribes, and a shared suppression list. Every send is claimed in Postgres under a lock after re-checking limits.',
    },
    {
      title: 'Automatic bounce circuit breakers',
      text: 'Halts sending automatically at an 8% bounce rate and keeps campaigns paused until a fix or manual reset clears the breaker.',
    },
  ],
  decisions: [
    {
      choice: 'Hold ambiguous send outcomes instead of auto-retrying',
      reason:
        'If a network drop occurs mid-request, the message may already have been accepted. Holding the lead for manual review avoids accidental duplicate outreach.',
    },
    {
      choice: 'Persist each nightly run as a database row',
      reason:
        'A deploy timed during cron previously skipped a night silently. Recording run state in Postgres lets missed runs catch up and triggers alarms when runs go quiet.',
    },
    {
      choice: 'Fail closed on any failed eligibility check',
      reason:
        'Every send requires passing campaign, domain, account, and recipient suppression checks. If any check errors out, the send is blocked.',
    },
  ],
  result: [
    'Delivers a fresh vetted company shortlist every morning automatically.',
    'Duplicate send attempts fail inside Postgres before reaching Amazon SES.',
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
        title: 'Ingest',
        text: 'Eleven source adapters pull new job posts each night within per-source budgets.',
        path: ['boards>run'],
      },
      {
        title: 'Qualify',
        text: 'An LLM classifier removes poor fits; DataScrapper enriches company details and contacts.',
        path: ['run>sort', 'sort>research'],
      },
      {
        title: 'Claim',
        text: 'Reserves the outbound send in Postgres under a lock after re-checking all limits and suppression lists.',
        path: ['research>claim'],
      },
      {
        title: 'Send',
        text: 'Dispatches only successfully claimed messages via Amazon SES.',
        path: ['claim>send'],
      },
      {
        title: 'Guard',
        text: 'Bounce and complaint webhooks open circuit breakers that block subsequent claims.',
        path: ['send>events', 'events>breaker', 'breaker>claim'],
      },
    ],
  },
}

export default remotejob
