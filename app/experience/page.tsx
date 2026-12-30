import { Fragment } from 'react'
import experienceData, { experienceTypeConfig, type ExperienceData } from '@/data/experienceData'
import Link from '@/components/Link'
import { Opening, Section, StackTags } from '@/components/design'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Experience',
  description:
    'Work history and open-source projects for Abdul Rafay Zahid: Incura, Softaims, Ebryx, Active Takeoff, Systems Limited, PITB, and Colloid Swarm.',
})

export default function ExperiencePage() {
  const workHistory = experienceData.filter((item) => item.type !== 'open-source')
  const openSource = experienceData.filter((item) => item.type === 'open-source')

  return (
    <>
      <Opening eyebrow="Timeline · ~3 years" title="Experience">
        <p>
          Full-time and part-time engineering roles across networking, email infrastructure,
          data-intensive backends, and applied AI.
        </p>
      </Opening>

      <Section title="Work history">
        <div className="divide-y divide-line">
          {workHistory.map((job) => (
            <Job key={job.id} job={job} />
          ))}
        </div>
      </Section>

      <Section title="Open source">
        <div className="divide-y divide-line">
          {openSource.map((job) => (
            <Job key={job.id} job={job} />
          ))}
        </div>
      </Section>
    </>
  )
}

function Job({ job }: { job: ExperienceData }) {
  const { label } = experienceTypeConfig[job.type]
  const place = job.location.toLowerCase() === label.toLowerCase() ? '' : `, ${job.location}`
  return (
    <article className="max-w-prose py-8 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 sm:flex-nowrap">
        <h3 className="min-w-0 text-heading font-semibold text-ink">
          {job.company}
          <span className="font-normal text-muted"> · {job.title}</span>
        </h3>
        <span className="shrink-0 whitespace-nowrap font-mono text-xs tabular-nums text-muted">
          {job.startDate} to {job.endDate?.toLowerCase() === 'present' ? 'present' : job.endDate}
        </span>
      </div>
      <p className="mt-1 font-mono text-xs text-muted">
        {label}
        {place}
      </p>
      <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[0.96875rem] leading-[1.6] text-ink marker:text-muted">
        {job.achievements.map((line) => (
          <li key={line}>{withLinks(line)}</li>
        ))}
      </ul>
      <div className="mt-4">
        <StackTags items={job.techStack} />
      </div>
      {job.href && (
        <p className="mt-3 text-small">
          <Link href={job.href} className="accent-link inline-flex min-h-9 items-center">
            {hostAndPath(job.href)}
          </Link>
        </p>
      )}
    </article>
  )
}

/* An achievement may end in "[address]"; it becomes a link in brackets that shows the address. */
function withLinks(line: string) {
  return line.split(/\[([^\]]+)\]/).map((part, i) =>
    i % 2 === 1 ? (
      <Fragment key={part}>
        (
        <Link href={part} className="accent-link">
          {hostAndPath(part)}
        </Link>
        )
      </Fragment>
    ) : (
      part
    )
  )
}

function hostAndPath(address: string) {
  return address.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
