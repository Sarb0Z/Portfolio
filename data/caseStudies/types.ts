import type { System } from '@/lib/systemDiagram'

export interface CaseStudy {
  slug: string
  name: string
  /* One sentence: what it is and what changed. Also the page's meta description. */
  summary: string
  /* A figure or a phrase, shown beside the name in the search palette. */
  label: string
  year: string
  kind: 'Work' | 'Open source' | 'Personal'
  role?: string
  link?: { href: string; text: string }
  stack: string[]
  problem: string[]
  built: { title: string; text: string }[]
  /* The home page introduces the system by the first one. */
  decisions: { choice: string; reason: string }[]
  result: string[]
  system: System
}
