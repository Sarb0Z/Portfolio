import caseStudies from '@/data/caseStudies'
import projectsData from '@/data/projectsData'
import { Opening, Row, Section } from '@/components/design'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Work',
  description:
    'Case studies by Abdul Rafay Zahid: network gateways, email infrastructure, property-tax and medical billing engines, voice agents and marketplaces.',
})

export default function Projects() {
  return (
    <>
      <Opening title="Things that had to hold up">
        <p>
          Each case study covers the problem, a diagram you can step through, the decisions and what
          changed.
        </p>
      </Opening>
      <Section title="Case studies">
        <ul>
          {caseStudies.map(({ slug, name, summary, year }) => (
            <Row key={slug} href={`/projects/${slug}`} title={name}>
              <p>{summary}</p>
              <p className="mt-1 text-small">{year}</p>
            </Row>
          ))}
        </ul>
      </Section>
      <Section title="Smaller pieces, on GitHub">
        <ul>
          {projectsData.map(({ id, title, description, href, stack, year }) => (
            <Row key={id} href={href} title={title} size="medium">
              <p>{description}</p>
              <p className="mt-1 text-small">
                {year}. {stack.join(', ')}.
              </p>
            </Row>
          ))}
        </ul>
      </Section>
    </>
  )
}
