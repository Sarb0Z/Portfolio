import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import { Opening, Row, Section, TextLink } from '@/components/design'
import Topics from '@/components/Topics'
import siteMetadata from '@/data/siteMetadata'

interface PaginationProps {
  totalPages: number
  currentPage: number
}

interface ListLayoutProps {
  title: string
  posts: CoreContent<Blog>[]
  pagination?: PaginationProps
  /* The slug of the tag this list is for, when it is for one. */
  currentTag?: string
}

export default function ListLayoutWithTags({
  title,
  posts,
  pagination,
  currentTag,
}: ListLayoutProps) {
  return (
    <>
      <Opening title={title}>
        <p>Notes on systems, infrastructure, and the plumbing under AI products.</p>
      </Opening>
      <Section title="Posts">
        <ul>
          {posts.map(({ path, date, title, summary }) => (
            <Row key={path} href={`/${path}`} title={title} size="medium">
              <p>{summary}</p>
              <time dateTime={date} className="mt-1 block text-small">
                {formatDate(date, siteMetadata.locale)}
              </time>
            </Row>
          ))}
        </ul>
        {pagination && pagination.totalPages > 1 && <Pagination {...pagination} />}
      </Section>
      <Section title="Topics">
        <Topics current={currentTag} />
      </Section>
    </>
  )
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const page = (number: number) => (number === 1 ? '/blog' : `/blog/page/${number}`)
  return (
    <nav aria-label="Pages of posts" className="mt-8 flex items-center gap-x-6 text-small">
      {currentPage > 1 && <TextLink href={page(currentPage - 1)}>Newer posts</TextLink>}
      <span className="text-muted">
        Page {currentPage} of {totalPages}
      </span>
      {currentPage < totalPages && <TextLink href={page(currentPage + 1)}>Older posts</TextLink>}
    </nav>
  )
}
