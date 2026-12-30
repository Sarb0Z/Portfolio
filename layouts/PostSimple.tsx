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
      <div className="mb-6">
        <TextLink href="/blog">← All posts</TextLink>
      </div>
      <Opening
        eyebrow={<time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>}
        title={title}
      >
        {summary && <p>{summary}</p>}
      </Opening>
      <div className="mt-12 border-t border-line pt-8 lg:mt-16 lg:grid lg:grid-cols-page lg:gap-x-10">
        <aside className="mb-8 text-small text-muted">
          <p className="font-mono text-xs text-muted">Published</p>
          <p className="mt-1 font-mono text-xs tabular-nums text-ink">
            <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
          </p>
          {tags && tags.length > 0 && (
            <div className="mt-5">
              <p className="font-mono text-xs text-muted">Topics</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/tags/${toSlug(tag)}`}
                      className="inline-flex min-h-8 items-center rounded-md border border-line bg-surface px-2.5 text-xs text-ink transition-colors hover:border-rule hover:bg-subtle"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
        <div className="min-w-0">
          <div className="prose">{children}</div>
          {HAS_COMMENTS && (
            <div className="mt-10" id="comment">
              <Comments slug={slug} />
            </div>
          )}
          <nav
            aria-label="More posts"
            className="mt-12 grid max-w-prose grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2"
          >
            {next?.path ? (
              <Link
                href={`/${next.path}`}
                className="row block rounded-xl border border-line bg-surface p-4 transition-colors hover:border-rule"
              >
                <span className="block font-mono text-xs text-muted">Newer</span>
                <span className="row-title mt-1 block text-small font-semibold text-ink">
                  {next.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {prev?.path && (
              <Link
                href={`/${prev.path}`}
                className="row block rounded-xl border border-line bg-surface p-4 transition-colors hover:border-rule sm:text-right"
              >
                <span className="block font-mono text-xs text-muted">Older</span>
                <span className="row-title mt-1 block text-small font-semibold text-ink">
                  {prev.title}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  )
}
