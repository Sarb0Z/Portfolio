import { Fragment } from 'react'
import experienceData, { experienceTypeConfig, type ExperienceData } from '@/data/experienceData'
import Link from '@/components/Link'
import { Opening, Section } from '@/components/design'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Experience',
  description:
    'Where Abdul Rafay Zahid has worked: Incura, Softaims, Ebryx and earlier, with what was built at each.',
})

export default function ExperiencePage() {
  return (
    <>
      <Opening title="Where the work happened">
        <p>
          About three years across a zero-trust network platform, an email platform built solo, a
          property-tax engine and a medical billing product.
        </p>
      </Opening>
      {experienceData.map((job) => (
        <Section key={job.id} title={job.company}>
          <Job job={job} />
        </Section>
      ))}
    </>
  )
}

function Job({ job }: { job: ExperienceData }) {
  const { label } = experienceTypeConfig[job.type]
  const place = job.location.toLowerCase() === label.toLowerCase() ? '' : `, ${job.location}`
  return (
    <div className="max-w-prose">
      <h3 className="text-heading font-semibold">{job.title}</h3>
      <p className="text-muted">
        {job.startDate} to {job.endDate?.toLowerCase() === 'present' ? 'now' : job.endDate}. {label}
        {place}.
      </p>
      <ul className="mt-5 list-disc space-y-2.5 pl-5 marker:text-muted">
        {job.achievements.map((line) => (
          <li key={line}>{withLinks(line)}</li>
        ))}
      </ul>
      <p className="mt-5 text-small text-muted">Built with {job.techStack.join(', ')}.</p>
      {job.href && (
        <p className="text-small">
          <Link href={job.href} className="link inline-flex min-h-11 items-center">
            {hostAndPath(job.href)}
          </Link>
        </p>
      )}
    </div>
  )
}

/* An achievement may end in "[address]"; it becomes a link in brackets that shows the address. */
function withLinks(line: string) {
  return line.split(/\[([^\]]+)\]/).map((part, i) =>
    i % 2 === 1 ? (
      <Fragment key={part}>
        (
        <Link href={part} className="link">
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
