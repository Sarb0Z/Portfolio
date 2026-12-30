import type { CaseStudy } from './types'

const instudi: CaseStudy = {
  slug: 'instudi',
  name: 'Instudi',
  category: 'AI & Voice',
  summary:
    'Built a RAG scholarship recommender over 16,000+ scholarships (78% match satisfaction across 5,000+ students), an essay assistant, and a counselor dashboard.',
  label: '78% match satisfaction',
  year: '2025',
  kind: 'Work',
  role: 'Software Engineer, Softaims',
  stack: [
    'TypeScript',
    'Next.js',
    'NestJS',
    'PostgreSQL',
    'MongoDB Atlas',
    'OpenAI',
    'LangChain',
    'Playwright',
    'pandas',
  ],
  problem: [
    'Students applying to US universities had to stitch together college details, scholarships, summer programs, and essay guidance across dozens of websites.',
    'Counselors spent significant time after every meeting manually copying action items into tracking spreadsheets without a unified caseload view.',
  ],
  built: [
    {
      title: 'Playwright scraping and institution ETL',
      text: 'Collected 10,000+ records per day across 50+ sources with Playwright and merged five public datasets into 9,217 institutions (up from 3,068) while preserving every existing database ID.',
    },
    {
      title: 'Hybrid RAG scholarship recommender',
      text: 'Embedded 16,000+ scholarships in MongoDB Atlas Vector Search, combining keyword and vector retrieval with reranking and eight eligibility filters, evaluated with RAGAS.',
    },
    {
      title: 'Grounded essay assistant',
      text: 'Built brainstorming and streaming draft reviews grounded in a retrieval library of scored essays, checking prompt compliance, ranking edits, and verifying suggestions before display.',
    },
    {
      title: 'Automated counselor dashboard',
      text: 'Wired Read AI meeting webhooks so an LLM extracts and files action items by student, mentor, owner, and category, paired with urgency-ranked deadline tracking.',
    },
  ],
  decisions: [
    {
      choice: 'Restrict LLM recommendations to existing database records',
      reason:
        'A college list containing even one hallucinated institution loses student trust immediately. Every suggested item is validated against the database and dropped if absent.',
    },
    {
      choice: 'Combine vector search with deterministic eligibility filters',
      reason:
        'Semantic similarity surfaces scholarships aligned with a student profile, but cannot reliably enforce hard constraints like grade level, citizenship, location, or GPA. Explicit filters run after retrieval.',
    },
    {
      choice: 'Preserve existing primary keys across dataset merges',
      reason:
        'Public college datasets rarely use consistent names. Matching incoming rows onto existing IDs prevented breaking references elsewhere in the student app.',
    },
  ],
  result: [
    'Reached 78% match satisfaction across 5,000+ students.',
    'Expanded the institution dataset from 3,068 to 9,217 colleges without breaking IDs.',
    'Automated counselor meeting follow-up filing from webhook to tracking table.',
  ],
  system: {
    flow: `sites[50+ sources] --> etl[Scrape and clean]
etl --> vectors[(Scholarship index)]
student[Student profile] --> search[Hybrid search]
vectors --> search
search --> rank[Rerank and filter]
rank --> match[Matches]`,
    steps: [
      {
        title: 'Ingest',
        text: 'Playwright scrapers pull data from 50+ sources, then clean and embed each scholarship.',
        path: ['sites>etl', 'etl>vectors'],
      },
      {
        title: 'Retrieve',
        text: 'Matches a student profile against the index using hybrid keyword and vector search.',
        path: ['student>search', 'vectors>search'],
      },
      {
        title: 'Filter',
        text: 'Reranks candidates and applies hard eligibility rules for grade, location, citizenship, and GPA.',
        path: ['search>rank'],
      },
      {
        title: 'Return',
        text: 'Outputs only verified records the student is eligible to apply for.',
        path: ['rank>match'],
      },
    ],
  },
}

export default instudi
