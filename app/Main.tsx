import type { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Contact from '@/components/Contact'
import SystemTrace from '@/components/SystemTrace'
import { Button, Opening, Row, Section, TextLink } from '@/components/design'
import { formatDate } from 'pliny/utils/formatDate'
import caseStudies from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'

const MAX_POSTS = 3

export default function Home({ posts }: { posts: CoreContent<Blog>[] }) {
  const [lead] = caseStudies
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <Opening title="Systems that hold up when the traffic shows up.">
        <p>
          I’m Abdul Rafay Zahid, a backend and systems engineer. I scale C++ network gateways, build
          mail infrastructure that sends 200K+ emails a day, and write the plumbing under AI
          products.
        </p>
      </Opening>
      <p className="mt-5 max-w-prose text-muted">
        Karachi, UTC+5, on Gulf and EU hours. Open to remote work, through an EOR or on contract,
        and to relocation with a sponsored visa.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1">
        <Button href="/resume.pdf">Resume (PDF)</Button>
        <TextLink href="/hire">Work with me</TextLink>
        <TextLink href={siteMetadata.github ?? ''}>GitHub</TextLink>
        <TextLink href={siteMetadata.linkedin ?? ''}>LinkedIn</TextLink>
      </div>

      <Section title={`${lead.name}, step by step`} wide>
        <SystemTrace slug={lead.slug} name={lead.name} system={lead.system} />
        <div className="mt-5">
          <TextLink href={`/projects/${lead.slug}`}>Read the {lead.name} case study</TextLink>
        </div>
      </Section>

      <Section title="The rule each system left me with">
        <ul>
          {caseStudies.map(({ slug, name, summary, decisions }) => (
            <Row key={slug} href={`/projects/${slug}`} title={decisions[0].choice}>
              <span className="font-semibold text-ink">{name}.</span> {summary}
            </Row>
          ))}
        </ul>
      </Section>

      <Section title="Writing">
        <ul>
          {posts.slice(0, MAX_POSTS).map(({ slug, date, title }) => (
            <Row key={slug} href={`/blog/${slug}`} title={title} size="medium">
              <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
            </Row>
          ))}
        </ul>
      </Section>

      <Contact question="Building something that has to hold up under load? Let’s talk." />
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
