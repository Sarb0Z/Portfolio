import { Opening, Row, Section } from '@/components/design'
import { getBookmarks } from '@/lib/raindrop'
import { sortByProperty } from '@/lib/utils'
import { genPageMetadata } from '@/app/seo'

export default async function BookmarksPage() {
  const bookmarks = await getBookmarks()
  const sortedBookmarks = sortByProperty(bookmarks || [], 'title') || []

  return (
    <>
      <Opening eyebrow="Raindrop sync" title="Bookmarks">
        <p>Saved links on backend systems, infrastructure, and engineering tools.</p>
      </Opening>
      <Section title="Collections">
        {sortedBookmarks.length === 0 && <p className="text-muted">Nothing synced yet.</p>}
        <ul>
          {sortedBookmarks.map(({ _id, slug, title, count }) => (
            <Row
              key={_id}
              href={`/bookmarks/${slug}`}
              title={title}
              size="medium"
              meta={`${count} ${count === 1 ? 'link' : 'links'}`}
            />
          ))}
        </ul>
      </Section>
    </>
  )
}

export const metadata = genPageMetadata({
  title: 'Bookmarks',
  description:
    'Links Abdul Rafay Zahid keeps, by collection: mostly systems, infrastructure, and tooling.',
})
