import type { System } from '@/lib/systemDiagram'

export interface CaseStudy {
  slug: string
  name: string
  /* One sentence: what it is and what changed. Also the page's meta description. */
  summary: string
  /* The figure or idea set large, and what it counts. */
  label: string
  labelNote: string
  year: string
  kind: 'Work' | 'Open source' | 'Personal'
  /* Shown on the home page with its diagram. */
  featured?: boolean
  role?: string
  link?: { href: string; text: string }
  stack: string[]
  problem: string[]
  built: { title: string; text: string }[]
  decisions: { choice: string; reason: string }[]
  result: string[]
  system: System
}
