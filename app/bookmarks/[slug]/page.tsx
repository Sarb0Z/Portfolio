import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { formatDate } from 'pliny/utils/formatDate'

import siteMetadata from '@/data/siteMetadata'
import Link from '@/components/Link'
import { Opening, Section, TextLink } from '@/components/design'
import {
  getBookmarkItems,
  getBookmarks,
  type Bookmark,
  type BookmarkItemsResponse,
} from '@/lib/raindrop'
import { sortByProperty } from '@/lib/utils'

interface PageProps {
  params: { slug: string }
}

export const dynamicParams = false
export const dynamic = 'force-static'
export const revalidate = false

export async function generateStaticParams() {
  const bookmarks = await getBookmarks()
  // For static export without API access, return a placeholder to satisfy Next.js
  // The page will show "not found" for this placeholder slug
  if (!bookmarks || bookmarks.length === 0) {
    return [{ slug: '_placeholder' }]
  }
  return bookmarks.map((bookmark) => ({ slug: bookmark.slug }))
}

async function fetchData(slug: string): Promise<{
  bookmarks: Bookmark[]
  currentBookmark: Bookmark
  bookmarkItems: BookmarkItemsResponse | null
}> {
  const bookmarks = await getBookmarks()
  if (!bookmarks) notFound()

  const currentBookmark = bookmarks.find((bookmark) => bookmark.slug === slug)
  if (!currentBookmark) notFound()

  const sortedBookmarks = sortByProperty(bookmarks, 'title') || []
  const bookmarkItems = await getBookmarkItems(currentBookmark._id)

  return {
    bookmarks: sortedBookmarks,
    currentBookmark,
    bookmarkItems,
  }
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = params
  const { currentBookmark, bookmarkItems } = await fetchData(slug)
  const items = bookmarkItems?.items || []

  return (
    <>
      <Opening title={currentBookmark.title}>
        <p>
          {currentBookmark.count} {currentBookmark.count === 1 ? 'link' : 'links'} in this
          collection.
        </p>
      </Opening>
      <Section title="Links">
        <ul className="space-y-8">
          {items.map((item) => (
            <li key={item._id} className="max-w-prose">
              <h3 className="font-semibold">
                <Link href={item.link} className="link">
                  {item.title}
                </Link>
              </h3>
              {(item.excerpt || item.note) && <p className="mt-1">{item.excerpt || item.note}</p>}
              <p className="mt-1 text-small text-muted">
                {item.domain && `${item.domain}, `}
                <time dateTime={item.created}>{formatDate(item.created, siteMetadata.locale)}</time>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <TextLink href="/bookmarks">All bookmarks</TextLink>
        </div>
      </Section>
    </>
  )
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata | null> {
  const { slug } = params
  const bookmarks = await getBookmarks()
  if (!bookmarks) return null

  const currentBookmark = bookmarks.find((bookmark) => bookmark.slug === slug)
  if (!currentBookmark) return null

  const siteUrl = `/bookmarks/${currentBookmark.slug}`
  const seoTitle = `${currentBookmark.title} | Bookmarks`
  const seoDescription = `Links Abdul Rafay Zahid keeps in his ${currentBookmark.title} collection.`

  return {
    title: seoTitle,
    description: seoDescription,
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: siteUrl,
    },
    alternates: {
      canonical: siteUrl,
    },
  }
}
