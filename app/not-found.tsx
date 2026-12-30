import { Opening, Button } from '@/components/design'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Page not found',
  description: 'This address does not exist. Browse the case studies or writing instead.',
})

export default function NotFound() {
  return (
    <>
      <Opening eyebrow="404" title="Page not found">
        <p>The link may be outdated or mistyped. Jump back to the main sections below.</p>
      </Opening>
      <div className="mt-7 flex flex-wrap gap-3">
        <Button href="/">Home</Button>
        <Button href="/projects" variant="secondary">
          Work
        </Button>
        <Button href="/blog" variant="secondary">
          Writing
        </Button>
      </div>
    </>
  )
}
