import { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import caseStudies, { type CaseStudy } from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'
import Link from '@/components/Link'
import SystemTrace from '@/components/SystemTrace'
import { Facts, MetricBadge, Opening, Row, Section, StackTags, TextLink } from '@/components/design'
import { genPageMetadata } from 'app/seo'

interface Props {
  params: { slug: string }
}

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

function findStudy(slug: string): CaseStudy {
  return caseStudies.find((study) => study.slug === slug) ?? notFound()
}

export function generateMetadata({ params }: Props) {
  const { name, summary } = findStudy(params.slug)
  return genPageMetadata({ title: `${name} case study`, description: summary })
}

export default function CaseStudyPage({ params }: Props) {
  const study = findStudy(params.slug)
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(study)) }}
      />
      <div className="mb-6">
        <TextLink href="/projects">← All work</TextLink>
      </div>

      <Opening
        eyebrow={
          <span className="inline-flex flex-wrap items-center gap-2">
            <span>{study.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{study.year}</span>
            <MetricBadge>{study.label}</MetricBadge>
          </span>
        }
        title={study.name}
      >
        <p>{study.summary}</p>
      </Opening>

      <div className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-6">
        <Facts items={facts(study)} />
      </div>

      <div className="mt-6 rounded-xl border border-accent/25 bg-accent-soft p-5 sm:p-6">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          Outcomes
        </h2>
        <ul className="mt-3 space-y-2 text-ink">
          {study.result.map((line) => (
            <li key={line} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      <Section title="Context">
        <div className="max-w-prose space-y-4">
          {study.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section title="Architecture" wide>
        <SystemTrace slug={study.slug} name={study.name} system={study.system} />
      </Section>

      <Section title="What I built">
        <ul>
          {study.built.map(({ title, text }) => (
            <Row key={title} title={title} size="small">
              {text}
            </Row>
          ))}
        </ul>
      </Section>

      <Section title="Technical tradeoffs">
        <ul>
          {study.decisions.map(({ choice, reason }) => (
            <Row key={choice} title={choice} size="medium">
              {reason}
            </Row>
          ))}
        </ul>
      </Section>

      <Neighbours study={study} />
    </article>
  )
}

function facts(study: CaseStudy): [string, ReactNode][] {
  const { year, kind, role, stack, link } = study
  const items: [string, ReactNode][] = [
    ['Year', kind === 'Work' ? year : `${year}, ${kind.toLowerCase()}`],
    ['Role', role],
    ['Stack', <StackTags key="stack" items={stack} />],
    [
      'Link',
      link && (
        <Link href={link.href} className="accent-link inline-flex items-center">
          {link.text}
        </Link>
      ),
    ],
  ]
  return items.filter(([, value]) => value)
}

function Neighbours({ study }: { study: CaseStudy }) {
  const at = caseStudies.indexOf(study)
  const previous = caseStudies[at - 1]
  const next = caseStudies[at + 1]
  return (
    <nav
      aria-label="More case studies"
      className="mt-16 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2 lg:mt-20"
    >
      {previous ? (
        <Neighbour study={previous} direction="Previous" />
      ) : (
        <div className="hidden sm:block" />
      )}
      {next && <Neighbour study={next} direction="Next" align="right" />}
    </nav>
  )
}

function Neighbour({
  study,
  direction,
  align = 'left',
}: {
  study: CaseStudy
  direction: 'Previous' | 'Next'
  align?: 'left' | 'right'
}) {
  return (
    <Link
      href={`/projects/${study.slug}`}
      className={`row block rounded-xl border border-line bg-surface p-5 transition-colors hover:border-rule hover:bg-subtle/40 ${
        align === 'right' ? 'sm:text-right' : ''
      }`}
    >
      <span className="block font-mono text-xs text-muted">{direction}</span>
      <span className="mt-1 block text-heading font-semibold text-ink">
        <span className="row-title">{study.name}</span>
      </span>
      <span className="mt-1 block font-mono text-xs tabular-nums text-muted">{study.label}</span>
    </Link>
  )
}

function structuredData(study: CaseStudy) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${study.name}: ${study.summary}`,
    description: study.summary,
    url: `${siteMetadata.siteUrl}/projects/${study.slug}/`,
    author: { '@type': 'Person', name: siteMetadata.author, url: siteMetadata.siteUrl },
  }
}
