import caseStudies from '@/data/caseStudies'
import projectsData from '@/data/projectsData'
import { CaseStudyRows } from '@/components/CaseStudyCards'
import ProjectLog from '@/components/ProjectLog'
import PageTitle from '@/components/PageTitle'
import { Eyebrow, SectionHeading } from '@/components/design'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Work',
  description:
    'Case studies by Abdul Rafay Zahid: network gateways, email infrastructure, property-tax and medical billing engines, voice agents and marketplaces.',
})

export default function Projects() {
  return (
    <>
      <div className="rise max-w-3xl pb-12">
        <Eyebrow>Work</Eyebrow>
        <div className="mt-3">
          <PageTitle>Things that had to hold up</PageTitle>
        </div>
        <p className="mt-5 text-lg text-muted">
          Each case study covers the problem, a diagram you can step through, the decisions and what
          changed.
        </p>
      </div>
      <CaseStudyRows studies={caseStudies} />
      <section className="pt-20">
        <SectionHeading title="Smaller pieces" aside="click a row to expand" />
        <div className="pt-8">
          <ProjectLog projects={projectsData} />
        </div>
      </section>
    </>
  )
}
