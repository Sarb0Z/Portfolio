import { Opening, Section } from '@/components/design'
import Topics from '@/components/Topics'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Topics',
  description:
    'Posts by Abdul Rafay Zahid, by topic: profiling, email and LLM infrastructure, computer vision.',
})

export default function Page() {
  return (
    <>
      <Opening title="Topics">
        <p>What the posts are about.</p>
      </Opening>
      <Section title="All topics">
        <Topics />
      </Section>
    </>
  )
}
