import caseStudies from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'
import Contact from '@/components/Contact'
import Link from '@/components/Link'
import { Button, Opening, Row, Section, TextLink } from '@/components/design'
import { genPageMetadata } from 'app/seo'

const RATE = 'from $40 an hour'
const SUBJECT = 'Project enquiry'

export const metadata = genPageMetadata({
  title: 'Work with me',
  description: `Backend, infrastructure and AI engineering for companies, ${RATE}. See the systems behind it and get in touch.`,
})

const services = [
  {
    title: 'Fix something slow or fragile',
    text: 'Lookups that time out, servers that fall over at peak, jobs that fail without telling anyone. I find the cause, fix it and add the check that would have caught it.',
    proof: ['taxdrop', 'invisily'],
  },
  {
    title: 'Add AI you can rely on',
    text: 'Search over your own data, document drafting, voice agents. The model does the language. Code decides what it may say, and checks what it said.',
    proof: ['incura', 'meridian', 'instudi'],
  },
  {
    title: 'Build the backend',
    text: 'APIs, databases, payments, background jobs and the admin tools your staff need, in Python, TypeScript or C++.',
    proof: ['taxdrop', 'bitely', 'ravi-travels'],
  },
  {
    title: 'Email and outreach at volume',
    text: 'Your own sending infrastructure, domain setup and warmup, campaigns that follow up, and a pipeline that finds the right people to write to.',
    proof: ['mailstation', 'remotejob'],
  },
  {
    title: 'Cloud and DevOps',
    text: 'AWS or Google Cloud written down as code, deploys that run themselves, monitoring that reaches a person, and access without long-lived keys.',
    proof: ['incura', 'bitely'],
  },
]

const steps = [
  {
    title: 'Write to me',
    text: 'Tell me what you have, what is wrong with it or missing, and when you need it. A few lines is plenty.',
  },
  {
    title: 'I come back with questions',
    text: 'Within a day. If I think you don’t need custom software, I’ll say so.',
  },
  {
    title: 'We start with one piece',
    text: 'We agree on something small enough to judge, what done looks like, and roughly how many hours it takes.',
  },
]

export default function HirePage() {
  return (
    <>
      <Opening title="Bring me the part that has to work">
        <p>
          I take on backend, infrastructure and AI work for companies whose software has to keep
          running after launch day.
        </p>
      </Opening>
      <p className="mt-10 text-statement">From $40 an hour, depending on the work.</p>
      <p className="mt-2 max-w-prose text-muted">Karachi, UTC+5, on Gulf and EU hours.</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1">
        <Button href={`mailto:${siteMetadata.email}?subject=${encodeURIComponent(SUBJECT)}`}>
          Email me about a project
        </Button>
        <TextLink href="/projects">See the work</TextLink>
      </div>
      <Services />
      <Section title="How it starts">
        <ol className="max-w-prose list-decimal space-y-6 pl-6 marker:font-semibold">
          {steps.map(({ title, text }) => (
            <li key={title} className="pl-2">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Contact question="What would you like off your plate?" subject={SUBJECT} />
    </>
  )
}

function Services() {
  return (
    <Section title="What I take on">
      <ul>
        {services.map(({ title, text, proof }) => (
          <Row key={title} title={title}>
            <p>{text}</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-5 text-small text-muted">
              <span>Shown in</span>
              {caseStudies
                .filter((study) => proof.includes(study.slug))
                .map((study) => (
                  <Link
                    key={study.slug}
                    href={`/projects/${study.slug}`}
                    className="link inline-flex min-h-11 items-center text-ink"
                  >
                    {study.name}
                  </Link>
                ))}
            </p>
          </Row>
        ))}
      </ul>
    </Section>
  )
}
