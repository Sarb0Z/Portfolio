import caseStudies from '@/data/caseStudies'
import projectsData from '@/data/projectsData'
import CaseStudyList from '@/components/CaseStudyList'
import { Opening, Row, Section, StackTags } from '@/components/design'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Work',
  description:
    'Case studies by Abdul Rafay Zahid: C++ network gateways, email infrastructure, property-tax and medical-billing systems, voice agents, and marketplaces.',
})

export default function Projects() {
  return (
    <>
      <Opening
        eyebrow={`${caseStudies.length} case studies · ${projectsData.length} repositories`}
        title="Selected work"
      >
        <p>
          Production systems and open-source tools across networking, email infrastructure, data
          pipelines, and applied AI.
        </p>
      </Opening>
      <Section title="Case studies">
        <CaseStudyList studies={caseStudies} />
      </Section>
      <Section title="Open source & smaller builds">
        <ul>
          {projectsData.map(({ id, title, description, href, stack, year, label }) => (
            <Row
              key={id}
              href={href}
              title={title}
              size="medium"
              meta={
                <span className="font-mono text-xs tabular-nums text-muted">
                  {label} · {year}
                </span>
              }
            >
              <p>{description}</p>
              <div className="mt-3">
                <StackTags items={stack} />
              </div>
            </Row>
          ))}
        </ul>
      </Section>
    </>
  )
}
