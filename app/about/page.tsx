import { Authors, allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import AuthorLayout from '@/layouts/AuthorLayout'
import Link from '@/components/Link'
import { coreContent } from 'pliny/utils/contentlayer'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'About',
  description:
    'Abdul Rafay Zahid is a backend and systems engineer in Karachi, working on network gateways, email infrastructure and the systems under AI products.',
})

export default function Page() {
  const author = allAuthors.find((p) => p.slug === 'sarbz') as Authors
  const mainContent = coreContent(author)

  return (
    <>
      <AuthorLayout content={mainContent}>
        <MDXLayoutRenderer code={author.body.code} components={{ a: Link }} />
      </AuthorLayout>
    </>
  )
}
