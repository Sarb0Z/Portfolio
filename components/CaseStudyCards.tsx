import Link from './Link'
import SystemDiagram from './SystemDiagram'
import { ArrowLink } from './design'
import type { CaseStudy } from '@/data/caseStudies'

/* The big version: the number, the sentence, and the system itself. */
export function CaseStudyFeature({ study }: { study: CaseStudy }) {
  const href = `/projects/${study.slug}`
  return (
    <article className="border-t hairline py-12 first:border-t-0 md:py-16">
      <div className="grid gap-6 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <h3 className="display text-3xl md:text-4xl">
            <Link href={href} className="transition-colors hover:text-accent">
              {study.name}
            </Link>
          </h3>
          <p className="mt-4 font-mono text-3xl tabular-nums tracking-tight text-accent">
            {study.label}
          </p>
          <p className="mt-1 text-sm text-muted">{study.labelNote}</p>
        </div>
        <div className="md:col-span-7">
          <p className="text-lg leading-relaxed text-ink/85">{study.summary}</p>
          <p className="mt-4 font-mono text-xs leading-relaxed text-muted">
            stack: {study.stack.join(', ')}
          </p>
          <ArrowLink href={href} className="mt-5">
            Read the case study
            <span className="sr-only">: {study.name}</span>
          </ArrowLink>
        </div>
      </div>
      <div className="mt-10 rounded-lg border hairline bg-surface px-4 py-8 lg:px-8 lg:py-12">
        <SystemDiagram slug={study.slug} system={study.system} />
      </div>
    </article>
  )
}

/* The small version: one line each, linking to the page. */
export function CaseStudyRows({ studies }: { studies: CaseStudy[] }) {
  return (
    <ol className="border-t hairline">
      {studies.map((study) => (
        <li key={study.slug} className="border-b hairline">
          <Link
            href={`/projects/${study.slug}`}
            className="group grid gap-x-6 gap-y-2 py-6 md:grid-cols-[3.5rem_1fr_15rem]"
          >
            <span className="font-mono text-xs tabular-nums text-muted md:pt-2">{study.year}</span>
            <span className="min-w-0">
              <span className="display block text-2xl leading-snug transition-colors group-hover:text-accent">
                {study.name}
              </span>
              <span className="mt-1 block max-w-2xl text-[15px] leading-relaxed text-muted">
                {study.summary}
              </span>
            </span>
            <span className="font-mono text-sm tabular-nums text-accent md:pt-2 md:text-right">
              {study.label}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
