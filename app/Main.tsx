import type { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Contact from '@/components/Contact'
import SystemTrace from '@/components/SystemTrace'
import {
  Button,
  MetricBadge,
  Opening,
  Row,
  Section,
  StackTags,
  TextLink,
} from '@/components/design'
import { formatDate } from 'pliny/utils/formatDate'
import caseStudies from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'

const MAX_POSTS = 3
const FEATURED_COUNT = 6

const PROOF = [
  {
    value: '200 → 5,000',
    label: 'Concurrent TLS clients',
    source: 'Invisily',
    href: '/projects/invisily',
  },
  {
    value: '200K+ / day',
    label: 'Emails across 1,000+ domains',
    source: 'Mailstation',
    href: '/projects/mailstation',
  },
  {
    value: '5.7s → 43ms',
    label: 'Lookup over 31.2M parcels',
    source: 'TaxDrop',
    href: '/projects/taxdrop',
  },
  {
    value: '~50 engineers',
    label: 'Agent scaffold adoption',
    source: 'Colloid Swarm',
    href: '/projects/colloid-swarm',
  },
]

export default function Home({ posts }: { posts: CoreContent<Blog>[] }) {
  const [lead] = caseStudies
  const featured = caseStudies.slice(0, FEATURED_COUNT)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <Opening
        eyebrow="Backend & systems engineer · Karachi, UTC+5"
        title="C++ gateways, mail infrastructure, and production AI backends."
      >
        <p>
          I’m Abdul Rafay Zahid. I build software at Softaims and part-time as Founding Engineer at
          Incura, focused on latency, delivery reliability, database performance, and guardrailed
          LLM systems.
        </p>
      </Opening>
      <p className="mt-4 max-w-prose text-small text-muted">
        Gulf and EU hours. Open to remote roles via EOR or contract, and to relocation with a
        sponsored visa.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Button href="/resume.pdf">Resume (PDF)</Button>
        <Button href="/hire" variant="secondary">
          Work with me
        </Button>
        <div className="flex items-center gap-4 pl-1">
          <TextLink href={siteMetadata.github ?? ''}>GitHub</TextLink>
          <TextLink href={siteMetadata.linkedin ?? ''}>LinkedIn</TextLink>
        </div>
      </div>

      <dl
        aria-label="Selected production metrics"
        className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {PROOF.map(({ value, label, source, href }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-xl border border-line bg-surface p-4 transition-colors hover:border-rule hover:bg-subtle/40"
          >
            <dt className="font-mono text-heading font-semibold tabular-nums text-ink transition-colors group-hover:text-accent">
              {value}
            </dt>
            <dd className="mt-1.5 text-small text-muted">{label}</dd>
            <dd className="mt-2 font-mono text-xs text-muted">{source}</dd>
          </Link>
        ))}
      </dl>

      <Section
        title="Selected work"
        action={
          <TextLink href="/projects" accent>
            All {caseStudies.length} case studies →
          </TextLink>
        }
      >
        <ul>
          {featured.map(({ slug, name, label, year, summary, stack }) => (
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
              <div className="mt-3">
                <StackTags items={stack} limit={4} />
              </div>
            </Row>
          ))}
        </ul>
      </Section>

      <Section
        title={`Architecture walkthrough: ${lead.name}`}
        action={
          <TextLink href={`/projects/${lead.slug}`} accent>
            Full {lead.name} case study →
          </TextLink>
        }
        wide
      >
        <SystemTrace slug={lead.slug} name={lead.name} system={lead.system} />
      </Section>

      <Section
        title="Writing"
        action={
          <TextLink href="/blog" accent>
            All posts →
          </TextLink>
        }
      >
        <ul>
          {posts.slice(0, MAX_POSTS).map(({ slug, date, title, summary }) => (
            <Row
              key={slug}
              href={`/blog/${slug}`}
              title={title}
              size="medium"
              meta={<time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>}
            >
              {summary && <p>{summary}</p>}
            </Row>
          ))}
        </ul>
      </Section>

      <Contact question="Working on a backend, infrastructure, or AI problem?" />
    </>
  )
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteMetadata.author,
  url: siteMetadata.siteUrl,
  jobTitle: 'Backend and systems engineer',
  email: `mailto:${siteMetadata.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
  sameAs: [siteMetadata.github, siteMetadata.linkedin],
}
