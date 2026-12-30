import caseStudies from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import { Button, Eyebrow, FactList, SectionHeading } from '@/components/design'
import { genPageMetadata } from 'app/seo'

const RATE = 'from $40 an hour'
const EMAIL_LINK = `mailto:${siteMetadata.email}?subject=${encodeURIComponent('Project enquiry')}`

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
    text: 'Usually within a day. If I think you don’t need custom software, I’ll say so.',
  },
  {
    title: 'We start with one piece',
    text: 'We agree on something small enough to judge, what done looks like, and roughly how many hours it takes.',
  },
]

export default function HirePage() {
  return (
    <>
      <div className="rise grid gap-10 pb-16 md:grid-cols-12 md:pb-20">
        <div className="md:col-span-8">
          <Eyebrow>Work with me</Eyebrow>
          <div className="mt-3">
            <PageTitle>Bring me the part that has to work</PageTitle>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            I take on backend, infrastructure and AI work for companies whose software has to keep
            running after launch day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={EMAIL_LINK}>Email me about a project</Button>
            <Button href="/projects" variant="ghost">
              See the work
            </Button>
          </div>
        </div>
        <div className="md:col-span-4 md:pt-10">
          <p className="font-mono text-4xl tabular-nums tracking-tight text-accent">$40+ / hour</p>
          <p className="mt-1 text-sm text-muted">Rates start here and depend on the work.</p>
          <FactList
            className="mt-6"
            items={[
              ['email', siteMetadata.email],
              ['hours', 'Gulf and EU overlap'],
              ['base', 'Karachi, UTC+5'],
            ]}
          />
        </div>
      </div>
      <Services />
      <section className="pt-20">
        <SectionHeading index="02" title="How it starts" />
        <ol className="grid gap-10 pt-8 md:grid-cols-3">
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <span className="font-mono text-xs text-accent">{i + 1}</span>
              <h3 className="mt-2 text-lg font-medium text-ink">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-24 border-t hairline pt-12">
        <p className="display max-w-3xl text-3xl leading-tight md:text-5xl">
          What would you like off your plate?{' '}
          <a href={EMAIL_LINK} className="link-underline hover:text-accent">
            Write to me.
          </a>
        </p>
      </section>
    </>
  )
}

function Services() {
  return (
    <section>
      <SectionHeading index="01" title="What I take on" />
      <ul>
        {services.map(({ title, text, proof }) => (
          <li key={title} className="grid gap-3 border-b hairline py-8 md:grid-cols-12 md:gap-10">
            <h3 className="display text-2xl leading-snug md:col-span-4">{title}</h3>
            <div className="md:col-span-8">
              <p className="max-w-prose leading-relaxed text-ink/85">{text}</p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                <span>See</span>
                {caseStudies
                  .filter((study) => proof.includes(study.slug))
                  .map((study) => (
                    <Link
                      key={study.slug}
                      href={`/projects/${study.slug}`}
                      className="link-underline text-ink hover:text-accent"
                    >
                      {study.name}
                    </Link>
                  ))}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
