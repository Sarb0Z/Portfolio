import caseStudies from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'
import Contact from '@/components/Contact'
import Link from '@/components/Link'
import { Button, Opening, Row, Section } from '@/components/design'
import { genPageMetadata } from 'app/seo'

const RATE = 'from $40/hr'
const SUBJECT = 'Project enquiry'

export const metadata = genPageMetadata({
  title: 'Work with me',
  description: `Backend, infrastructure, and AI engineering contract work, ${RATE}. See relevant case studies and get in touch.`,
})

const services = [
  {
    title: 'Performance and reliability fixes',
    text: 'Slow database queries, connection leaks, services failing under peak traffic, and silent job failures. I profile the bottleneck, fix the root cause, and add monitoring so it stays caught.',
    proof: ['taxdrop', 'invisily'],
  },
  {
    title: 'Guardrailed AI and voice systems',
    text: 'RAG pipelines, document drafting, and voice onboarding agents where business logic, retrieval, citations, and state stay deterministic in code rather than left to prompt luck.',
    proof: ['incura', 'meridian', 'instudi'],
  },
  {
    title: 'Backend and API engineering',
    text: 'Production APIs, relational data modeling, Stripe and split-billing workflows, background job queues, and internal operator consoles in Python, TypeScript, or C++.',
    proof: ['taxdrop', 'bitely', 'ravi-travels'],
  },
  {
    title: 'High-volume email infrastructure',
    text: 'Self-hosted sending stacks on KumoMTA or Amazon SES, bulk SPF/DKIM/DMARC automation, warmup scheduling, deliverability monitoring, and outbound pipelines.',
    proof: ['mailstation', 'remotejob'],
  },
  {
    title: 'Cloud infrastructure and CI/CD',
    text: 'AWS and Google Cloud provisioned in OpenTofu or Terraform, OIDC-based GitHub Actions deploys without long-lived keys, alerting, and environment isolation.',
    proof: ['incura', 'bitely'],
  },
]

const steps = [
  {
    title: 'Send context',
    text: 'Email a short summary of the system, the problem or milestone, and your timeline. A few lines is enough to start.',
  },
  {
    title: 'Technical follow-up',
    text: 'I reply within a day with clarifying questions and an honest assessment of whether custom engineering is the right fix.',
  },
  {
    title: 'Scoped first deliverable',
    text: 'We agree on one bounded piece of work, clear acceptance criteria, and an estimated hour range before committing to a larger engagement.',
  },
]

export default function HirePage() {
  return (
    <>
      <Opening
        eyebrow="Contract & consulting · Karachi, UTC+5"
        title="Backend, infrastructure, and AI engineering"
      >
        <p>
          Available for focused contract work and technical rescues where reliability, latency, and
          clean architecture matter.
        </p>
      </Opening>

      <div className="mt-8 rounded-xl border border-line bg-surface p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="font-mono text-heading font-semibold tabular-nums text-ink">
            From $40/hr depending on scope
          </p>
          <p className="mt-1 text-small text-muted">
            Working Gulf and EU hours (UTC+5). Clear hourly or scoped milestones.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
          <Button href={`mailto:${siteMetadata.email}?subject=${encodeURIComponent(SUBJECT)}`}>
            Email about a project
          </Button>
          <Button href="/projects" variant="secondary">
            Browse case studies
          </Button>
        </div>
      </div>

      <Section title="Capabilities">
        <ul>
          {services.map(({ title, text, proof }) => (
            <Row key={title} title={title} size="medium">
              <p>{text}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-muted">Examples:</span>
                {caseStudies
                  .filter((study) => proof.includes(study.slug))
                  .map((study) => (
                    <Link
                      key={study.slug}
                      href={`/projects/${study.slug}`}
                      className="inline-flex min-h-8 items-center rounded-md border border-line bg-subtle px-2.5 font-mono text-xs text-ink transition-colors hover:border-accent/40 hover:bg-accent-soft hover:text-accent"
                    >
                      {study.name}
                    </Link>
                  ))}
              </div>
            </Row>
          ))}
        </ul>
      </Section>

      <Section title="How it works">
        <ol className="space-y-4">
          {steps.map(({ title, text }, idx) => (
            <li key={title} className="flex gap-4 rounded-xl border border-line bg-surface p-5">
              <span className="shrink-0 whitespace-nowrap font-mono text-small font-semibold tabular-nums text-accent">
                0{idx + 1}
              </span>
              <div>
                <h3 className="text-body font-semibold text-ink">{title}</h3>
                <p className="mt-1 max-w-prose text-small text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Contact question="Have a system or scope you want to talk through?" subject={SUBJECT} />
    </>
  )
}
