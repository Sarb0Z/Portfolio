import { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import caseStudies, { type CaseStudy } from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'
import Link from '@/components/Link'
import SystemTrace from '@/components/SystemTrace'
import { Facts, Opening, Row, Section } from '@/components/design'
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
      <Opening title={study.name}>
        <p>{study.summary}</p>
      </Opening>
      <div className="mt-10">
        <Facts items={facts(study)} />
      </div>

      <Section title="The problem">
        <div className="max-w-prose space-y-4">
          {study.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section title="How it works" wide>
        <SystemTrace slug={study.slug} name={study.name} system={study.system} />
      </Section>
      <Section title="Decisions">
        <ul>
          {study.decisions.map(({ choice, reason }) => (
            <Row key={choice} title={choice}>
              {reason}
            </Row>
          ))}
        </ul>
      </Section>
      <Section title="What was built">
        <ul>
          {study.built.map(({ title, text }) => (
            <Row key={title} title={title} size="small">
              {text}
            </Row>
          ))}
        </ul>
      </Section>
      <Section title="Result">
        <ul className="max-w-prose space-y-3">
          {study.result.map((line) => (
            <li key={line} className="text-heading">
              {line}
            </li>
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
    ['Built with', stack.join(', ')],
    [
      'Link',
      link && (
        <Link
          href={link.href}
          className="link relative after:absolute after:inset-x-0 after:-inset-y-3"
        >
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
      className="mt-16 flex flex-wrap justify-between gap-6 border-t border-ink pt-5 lg:mt-24"
    >
      {previous && <Neighbour study={previous} direction="Previous" />}
      {next && <Neighbour study={next} direction="Next" />}
    </nav>
  )
}

function Neighbour({ study, direction }: { study: CaseStudy; direction: 'Previous' | 'Next' }) {
  return (
    <Link href={`/projects/${study.slug}`} className="row block min-h-11">
      <span className="block text-small text-muted">{direction}</span>
      <span className="text-statement">
        <span className="row-title">{study.name}</span>
      </span>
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
