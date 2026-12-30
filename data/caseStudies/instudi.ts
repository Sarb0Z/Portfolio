import type { CaseStudy } from './types'

const instudi: CaseStudy = {
  slug: 'instudi',
  name: 'Instudi',
  summary:
    'College and scholarship matching for 5,000+ students, built on a RAG recommender over 16,000+ scholarships.',
  label: '78%',
  labelNote: 'match satisfaction across 5,000+ students',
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
    'A student applying to US universities pieces the process together from dozens of sites: college data, scholarships, summer programs, essay advice.',
    'Their counselors had the opposite problem. Every meeting produced action items that somebody sorted into a tracking table by hand, and there was no single view of who was falling behind.',
  ],
  built: [
    {
      title: 'The data',
      text: 'Playwright scrapers collected 10,000+ records a day from 50+ sources, and an ETL merged five public datasets into a dataset of 9,217 institutions without changing an existing ID.',
    },
    {
      title: 'The recommender',
      text: '16,000+ scholarships were embedded and searched against a student’s profile with hybrid keyword and vector search, then reranked and filtered by eligibility. RAGAS measured the retrieval.',
    },
    {
      title: 'An essay assistant',
      text: 'It brainstormed from a profile or a draft, reviewed a draft against its prompt, ranked what to fix first and checked each suggestion before showing it.',
    },
    {
      title: 'A counselor dashboard',
      text: 'Meeting notes arrived by webhook and an LLM filed each action item by student, owner and category. Deadlines were ranked by urgency across the whole caseload.',
    },
  ],
  decisions: [
    {
      choice: 'The model may only name what is in the database',
      reason:
        'A college list with one invented college is worse than no list. Anything the model suggests that isn’t a real record is dropped.',
    },
    {
      choice: 'Search by meaning, then filter by rule',
      reason:
        'Similarity finds a scholarship that fits a student’s story. It can’t tell that they are in the wrong grade, so hard rules decide that.',
    },
    {
      choice: 'Keep every existing ID',
      reason:
        'Five datasets rarely agree on how to write a college’s name. Matching each one to the record it already had means anything that used the old ID still finds the same college.',
    },
  ],
  result: [
    '78% match satisfaction across 5,000+ students.',
    'A dataset of 9,217 institutions, from a base of 3,068.',
    'Meeting action items filed themselves into the counselors’ tracking table.',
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
        title: 'Collect',
        text: 'Scrapers read each source, and every scholarship is cleaned and embedded.',
        path: ['sites>etl', 'etl>vectors'],
      },
      {
        title: 'Search',
        text: 'A student’s profile is matched by keyword and by meaning.',
        path: ['student>search', 'vectors>search'],
      },
      {
        title: 'Narrow',
        text: 'Results are reranked, then grade, location, citizenship and GPA rules remove what the student can’t get.',
        path: ['search>rank'],
      },
      {
        title: 'Match',
        text: 'What is left is a short list of things the student can actually apply for.',
        path: ['rank>match'],
      },
    ],
  },
}

export default instudi
