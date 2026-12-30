import { ReactNode } from 'react'
import { slug as toSlug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import { Opening, TextLink } from '@/components/design'
import siteMetadata from '@/data/siteMetadata'

/* Giscus answers with an error until its repository is set (.env.example), so no button before that. */
const HAS_COMMENTS = Boolean(process.env.NEXT_PUBLIC_GISCUS_REPO)

interface LayoutProps {
  content: CoreContent<Blog>
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostSimple({ content, next, prev, children }: LayoutProps) {
  const { slug, date, title, tags, summary } = content

  return (
    <article>
      <Opening title={title}>{summary && <p>{summary}</p>}</Opening>
      <div className="mt-12 border-t border-ink pt-5 lg:mt-16 lg:grid lg:grid-cols-page lg:gap-x-8">
        <div className="mb-8 text-small text-muted">
          <p>
            <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-4 lg:block">
            {tags?.map((tag) => (
              <li key={tag}>
                <Link
                  href={`/tags/${toSlug(tag)}`}
                  className="link inline-flex min-h-11 items-center lg:min-h-0"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <div className="prose">{children}</div>
          {HAS_COMMENTS && (
            <div className="mt-10" id="comment">
              <Comments slug={slug} />
            </div>
          )}
          <nav aria-label="More posts" className="mt-10 max-w-prose border-t border-line pt-4">
            {next?.path && (
              <p className="mb-3">
                <span className="block text-small text-muted">Newer</span>
                <TextLink href={`/${next.path}`}>{next.title}</TextLink>
              </p>
            )}
            {prev?.path && (
              <p className="mb-3">
                <span className="block text-small text-muted">Older</span>
                <TextLink href={`/${prev.path}`}>{prev.title}</TextLink>
              </p>
            )}
            <TextLink href="/blog">All posts</TextLink>
          </nav>
        </div>
      </div>
    </article>
  )
}
