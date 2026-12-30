import type { System } from '@/lib/systemDiagram'

export type CaseStudyCategory = 'Systems & Infra' | 'AI & Voice' | 'Product Backends'

export interface CaseStudy {
  slug: string
  name: string
  category: CaseStudyCategory
  /* One sentence: what it is and what changed. Also the page's meta description. */
  summary: string
  /* Concise metric or technical label shown beside the title. */
  label: string
  year: string
  kind: 'Work' | 'Open source' | 'Personal'
  role?: string
  link?: { href: string; text: string }
  stack: string[]
  problem: string[]
  built: { title: string; text: string }[]
  decisions: { choice: string; reason: string }[]
  result: string[]
  system: System
}
