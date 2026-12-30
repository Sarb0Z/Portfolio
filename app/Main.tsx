import Image from 'next/image'
import type { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import ProjectLog from '@/components/ProjectLog'
import { CaseStudyFeature, CaseStudyRows } from '@/components/CaseStudyCards'
import {
  ArrowLink,
  Availability,
  Button,
  FactList,
  SectionHeading,
  Stat,
} from '@/components/design'
import caseStudies from '@/data/caseStudies'
import projectsData from '@/data/projectsData'
import siteMetadata from '@/data/siteMetadata'

const MAX_POSTS = 3
const PROOF = ['invisily', 'mailstation', 'taxdrop', 'colloid-swarm']

export default function Home({ posts }: { posts: CoreContent<Blog>[] }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <Hero />
      <Proof />
      <section className="pt-20">
        <SectionHeading
          index="01"
          title="Selected systems"
          aside={<ArrowLink href="/projects">All work</ArrowLink>}
        />
        {caseStudies
          .filter((study) => study.featured)
          .map((study) => (
            <CaseStudyFeature key={study.slug} study={study} />
          ))}
      </section>
      <section className="pt-12">
        <SectionHeading index="02" title="More case studies" />
        <div className="pt-8">
          <CaseStudyRows studies={caseStudies.filter((study) => !study.featured)} />
        </div>
      </section>
      <section className="pt-20">
        <SectionHeading index="03" title="Smaller pieces" aside="click a row to expand" />
        <div className="pt-8">
          <ProjectLog projects={projectsData} />
        </div>
      </section>
      <Writing posts={posts.slice(0, MAX_POSTS)} />
      <Now />
      <Contact />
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

function Hero() {
  return (
    <section className="rise grid gap-10 pb-16 md:grid-cols-12 md:items-end md:pb-20">
      <div className="md:col-span-8">
        <Availability />
        <h1 className="display mt-5 text-[2.75rem] leading-[1.02] md:text-7xl">
          Systems that hold up <em className="text-accent">when the traffic shows up.</em>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          I&apos;m Abdul Rafay Zahid, a backend and systems engineer in Karachi. I scale C++ network
          gateways, build mail infrastructure that sends 200K+ emails a day, and write the plumbing
          under AI products.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/resume.pdf">Resume (PDF)</Button>
          <Button href="/hire" variant="ghost">
            Work with me
          </Button>
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <li>
            <Link href={siteMetadata.github ?? ''} className="link-underline hover:text-accent">
              GitHub
            </Link>
          </li>
          <li>
            <Link href={siteMetadata.linkedin ?? ''} className="link-underline hover:text-accent">
              LinkedIn
            </Link>
          </li>
          <li>
            <a href={`mailto:${siteMetadata.email}`} className="link-underline hover:text-accent">
              {siteMetadata.email}
            </a>
          </li>
        </ul>
      </div>
      <div className="md:col-span-4">
        <Portrait />
        <FactList
          className="mt-8"
          items={[
            ['now', 'Softaims, and founding engineer at Incura'],
            ['base', 'Karachi, UTC+5'],
            ['hours', 'Gulf and EU overlap'],
            ['open to', 'remote, EOR, sponsored relocation'],
            ['learning', 'Rust, via a terminal music player'],
          ]}
        />
      </div>
    </section>
  )
}

/* The photo is a circle on black, so the frame is a circle too and trims the black edge. */
function Portrait() {
  return (
    <div className="aspect-square w-40 max-w-full overflow-hidden rounded-full border hairline md:w-56">
      <Image
        src="/static/images/avatar.png"
        alt="Abdul Rafay Zahid"
        width={894}
        height={974}
        priority
        className="h-full w-full scale-[1.05] object-cover object-[50%_81%] grayscale transition duration-500 hover:grayscale-0"
      />
    </div>
  )
}

function Proof() {
  const proof = caseStudies.filter((study) => PROOF.includes(study.slug))
  return (
    <section
      aria-label="Results"
      className="grid grid-cols-2 gap-8 border-y hairline py-8 md:grid-cols-4"
    >
      {proof.map((study) => (
        <Link key={study.slug} href={`/projects/${study.slug}`} className="group">
          <Stat value={study.label} label={study.labelNote} />
        </Link>
      ))}
    </section>
  )
}

function Writing({ posts }: { posts: CoreContent<Blog>[] }) {
  return (
    <section className="pt-20">
      <SectionHeading
        index="04"
        title="Writing"
        aside={<ArrowLink href="/blog">All posts</ArrowLink>}
      />
      <ul>
        {posts.map(({ slug, date, title, summary }) => (
          <li
            key={slug}
            className="grid gap-2 border-t hairline py-6 first:border-t-0 md:grid-cols-[9rem_1fr] md:gap-8"
          >
            <time dateTime={date} className="font-mono text-xs tabular-nums text-muted">
              {date.slice(0, 10)}
            </time>
            <div>
              <h3 className="display text-2xl">
                <Link href={`/blog/${slug}`} className="transition-colors hover:text-accent">
                  {title}
                </Link>
              </h3>
              <p className="mt-2 text-[15px] text-muted">{summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Now() {
  const entries = [
    [
      'Building',
      'ClearClaim at Incura, which finds what insurers owe medical practices, and the AWS setup under it.',
    ],
    [
      'Learning',
      'Rust, by building a terminal music player. I already think in ownership and lifetimes from C++; Rust makes the compiler check it.',
    ],
    [
      'Drawn to',
      'Computer vision, robotics, and autonomy, specifically the backend and infrastructure side of hard-tech.',
    ],
  ]
  return (
    <section className="pt-20">
      <SectionHeading index="05" title="Now" />
      <dl className="grid gap-8 pt-8 md:grid-cols-3">
        {entries.map(([term, text]) => (
          <div key={term}>
            <dt className="eyebrow">{term}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-ink/85">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Contact() {
  return (
    <section className="mt-24 border-t hairline pt-12">
      <p className="display max-w-3xl text-3xl leading-tight md:text-5xl">
        Building something that has to hold up under load?{' '}
        <a href={`mailto:${siteMetadata.email}`} className="link-underline hover:text-accent">
          Let&apos;s talk.
        </a>
      </p>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
        <ArrowLink href="/resume.pdf">Hiring? Read my resume</ArrowLink>
        <ArrowLink href="/hire">Have a project? See how I work</ArrowLink>
      </div>
      <p className="mt-6 font-mono text-xs text-muted">
        {siteMetadata.email}
        <span className="mx-2">&middot;</span>
        replies within a day, Karachi time
      </p>
    </section>
  )
}
