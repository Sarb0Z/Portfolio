import { Opening, TextLink } from '@/components/design'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'No such page',
  description: 'This address leads nowhere. Find the case studies and the writing from here.',
})

export default function NotFound() {
  return (
    <>
      <Opening title="No such page">
        <p>The address may have moved, or it never existed. Try one of these instead.</p>
      </Opening>
      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-1">
        <TextLink href="/">Home</TextLink>
        <TextLink href="/projects">Work</TextLink>
        <TextLink href="/blog">Writing</TextLink>
      </div>
    </>
  )
}
