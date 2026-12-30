import { notFound } from 'next/navigation'
import caseStudies, { type CaseStudy } from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import SystemDiagram from '@/components/SystemDiagram'
import SystemTrace from '@/components/SystemTrace'
import { ArrowLink, FactList, SectionHeading } from '@/components/design'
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
      <Opening study={study} />
      <section>
        <SectionHeading index="01" title="The problem" />
        <div className="max-w-prose space-y-4 pt-8 text-lg leading-relaxed text-ink/85">
          {study.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section className="pt-20">
        <SectionHeading index="02" title="How it works" aside="choose a step to follow it" />
        <div className="pt-8">
          <SystemTrace steps={study.system.steps}>
            <SystemDiagram slug={study.slug} system={study.system} />
          </SystemTrace>
        </div>
      </section>
      <Built study={study} />
      <Decisions study={study} />
      <Result study={study} />
      <Neighbours study={study} />
    </article>
  )
}

function Opening({ study }: { study: CaseStudy }) {
  const facts: [string, string][] = [
    ['year', study.year],
    ...(study.role ? [['role', study.role] as [string, string]] : []),
    ['stack', study.stack.join(', ')],
  ]
  return (
    <header className="rise grid gap-10 pb-16 md:grid-cols-12 md:pb-20">
      <div className="md:col-span-8">
        <p className="eyebrow">
          <Link href="/projects" className="transition-colors hover:text-accent">
            Work
          </Link>
        </p>
        <div className="mt-3">
          <PageTitle>{study.name}</PageTitle>
        </div>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          {study.summary}
        </p>
        <p className="mt-10 font-mono text-3xl tabular-nums tracking-tight text-accent md:text-5xl">
          {study.label}
        </p>
        <p className="mt-2 text-muted">{study.labelNote}</p>
      </div>
      <div className="md:col-span-4 md:pt-10">
        <FactList items={facts} />
        {study.link && (
          <ArrowLink href={study.link.href} className="mt-6">
            {study.link.text}
          </ArrowLink>
        )}
      </div>
    </header>
  )
}

function Built({ study }: { study: CaseStudy }) {
  return (
    <section className="pt-20">
      <SectionHeading index="03" title="What was built" />
      <dl>
        {study.built.map(({ title, text }) => (
          <div
            key={title}
            className="grid gap-2 border-b hairline py-6 md:grid-cols-12 md:gap-10 md:py-8"
          >
            <dt className="display text-2xl leading-snug md:col-span-4">{title}</dt>
            <dd className="max-w-prose leading-relaxed text-ink/85 md:col-span-8">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Decisions({ study }: { study: CaseStudy }) {
  return (
    <section className="pt-20">
      <SectionHeading index="04" title="Decisions" />
      <dl className="grid gap-10 pt-8 md:grid-cols-3">
        {study.decisions.map(({ choice, reason }) => (
          <div key={choice}>
            <dt className="text-lg font-medium leading-snug text-ink">{choice}</dt>
            <dd className="mt-3 leading-relaxed text-muted">{reason}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Result({ study }: { study: CaseStudy }) {
  return (
    <section className="pt-20">
      <SectionHeading index="05" title="Result" />
      <ul className="max-w-3xl space-y-4 pt-8">
        {study.result.map((line) => (
          <li key={line} className="display text-2xl leading-snug md:text-[1.75rem]">
            {line}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Neighbours({ study }: { study: CaseStudy }) {
  const at = caseStudies.indexOf(study)
  const previous = caseStudies[at - 1]
  const next = caseStudies[at + 1]
  return (
    <nav
      aria-label="More case studies"
      className="mt-24 grid grid-cols-2 gap-6 border-t hairline pt-6"
    >
      <div>{previous && <Neighbour study={previous} direction="Previous" />}</div>
      <div className="text-right">{next && <Neighbour study={next} direction="Next" />}</div>
    </nav>
  )
}

function Neighbour({ study, direction }: { study: CaseStudy; direction: 'Previous' | 'Next' }) {
  return (
    <Link href={`/projects/${study.slug}`} className="group inline-block">
      <span className="eyebrow block">{direction}</span>
      <span className="display mt-2 block text-2xl transition-colors group-hover:text-accent">
        {study.name}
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
