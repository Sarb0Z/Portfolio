'use client'

import { useState } from 'react'
import type { CaseStudy, CaseStudyCategory } from '@/data/caseStudies/types'
import { MetricBadge, Row, StackTags } from './design'
import { cn } from '@/lib/utils'

const CATEGORIES: ('All' | CaseStudyCategory)[] = [
  'All',
  'Systems & Infra',
  'AI & Voice',
  'Product Backends',
]

export default function CaseStudyList({ studies }: { studies: CaseStudy[] }) {
  const [selected, setSelected] = useState<'All' | CaseStudyCategory>('All')

  const visible =
    selected === 'All' ? studies : studies.filter((study) => study.category === selected)

  const countFor = (category: 'All' | CaseStudyCategory) =>
    category === 'All'
      ? studies.length
      : studies.filter((study) => study.category === category).length

  return (
    <div>
      <div
        role="group"
        aria-label="Filter case studies by domain"
        className="mb-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = category === selected
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(category)}
              className={cn(
                'inline-flex min-h-10 items-center gap-2 rounded-md border px-3 text-small',
                active
                  ? 'border-ink bg-ink font-medium text-surface'
                  : 'border-line bg-surface text-ink hover:border-rule hover:bg-subtle'
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  'font-mono text-xs tabular-nums',
                  active ? 'text-surface/80' : 'text-muted'
                )}
              >
                {countFor(category)}
              </span>
            </button>
          )
        })}
      </div>

      <ul>
        {visible.map(({ slug, name, label, summary, year, category, role, stack }) => (
          <Row
            key={slug}
            href={`/projects/${slug}`}
            title={name}
            meta={
              <span className="inline-flex max-w-full flex-wrap items-center gap-2">
                <MetricBadge>{label}</MetricBadge>
                <span>{year}</span>
              </span>
            }
          >
            <p>{summary}</p>
            <p className="mt-2 font-mono text-xs text-muted">
              {category}
              {role ? ` · ${role}` : ''}
            </p>
            <div className="mt-3">
              <StackTags items={stack} limit={5} />
            </div>
          </Row>
        ))}
      </ul>
    </div>
  )
}
