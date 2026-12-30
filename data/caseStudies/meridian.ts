import type { CaseStudy } from './types'

const meridian: CaseStudy = {
  slug: 'meridian',
  name: 'Meridian',
  summary:
    'A voice agent that interviews a business owner and fills in their numbers, where the server decides every question and every answer is saved exactly once.',
  label: 'exactly once',
  labelNote: 'how often each spoken answer is saved, however often the agent retries',
  year: '2026',
  kind: 'Work',
  role: 'Sole developer of the voice feature',
  stack: [
    'TypeScript',
    'NestJS',
    'PostgreSQL',
    'Redis',
    'ElevenLabs',
    'React Native',
    'Expo',
    'Prisma',
  ],
  problem: [
    'Meridian shows small service businesses what they really earn per hour. To do that it needs their overhead, roles, rates, services and prices, and nobody enjoys typing those into a form.',
    'A spoken interview is easier for the owner and harder for the software. Left to remember a long conversation by itself, a voice agent skips questions, asks them twice, and can’t be tested without a person on the line.',
  ],
  built: [
    {
      title: 'An interview the server runs',
      text: 'The backend works out which value is still missing and what to say next. The agent handles one turn at a time and is never asked to keep track.',
    },
    {
      title: 'Saves that survive retries',
      text: 'Each save is keyed on the session, the tool call and a hash of its contents, and recorded in the same transaction as the write. A lock per session keeps two calls from overlapping.',
    },
    {
      title: 'A ceiling on every call',
      text: 'The vendor charges 2.5 times more past 20 minutes. The app warns and ends the call before that, and the server sets its own cutoff in case the app doesn’t.',
    },
    {
      title: 'A check after hanging up',
      text: 'Eight figures from the call’s transcript are compared with what was saved.',
    },
    {
      title: 'The mobile screen',
      text: 'Answers appear on the screen while the owner is still talking, with a timer and a recap at the end.',
    },
  ],
  decisions: [
    {
      choice: 'Keep the state out of the agent',
      reason:
        'With the server choosing every question, the whole interview can be replayed in a test with no call and no microphone.',
    },
    {
      choice: 'Don’t trust the call’s ID alone',
      reason:
        'Some models reuse one ID for two different calls. A key built on that ID would drop the second answer and say nothing.',
    },
    {
      choice: 'Never ask an owner for a percentage',
      reason:
        'People know what a job earns. They don’t know its share of overhead, so the server works that out from the numbers they do have.',
    },
  ],
  result: [
    'The full interview script is tested offline.',
    'A retried or repeated call can’t save an answer twice or lose one.',
    'No call can reach the higher rate, because the app and the server each enforce the limit.',
  ],
  system: {
    flow: `owner[Owner] --> agent[Voice agent]
agent --> tools[Tool calls]
tools --> server[Interview server]
server --> agent
server --> ledger[(Ledger)]
ledger --> profile[Business profile]
server --> app[Mobile app]`,
    steps: [
      {
        title: 'Listen',
        text: 'The owner answers out loud, and the agent turns the answer into a tool call.',
        path: ['owner>agent', 'agent>tools'],
      },
      {
        title: 'Save',
        text: 'The server checks the value and writes it once, with its ledger entry in the same transaction.',
        path: ['tools>server', 'server>ledger', 'ledger>profile'],
      },
      {
        title: 'Ask',
        text: 'It looks for the next missing value and hands the agent one question to speak.',
        path: ['server>agent', 'agent'],
      },
      {
        title: 'Show',
        text: 'The captured number appears on the app’s screen while the call goes on.',
        path: ['server>app'],
      },
    ],
  },
}

export default meridian
