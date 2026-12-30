import ListLayout from '@/layouts/ListLayoutWithTags'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'

const POSTS_PER_PAGE = 5

export const metadata = genPageMetadata({
  title: 'Writing',
  description: 'Postmortems and notes on systems, profiling, email infrastructure and AI products.',
})

export default function BlogPage() {
  const posts = allCoreContent(sortPosts(allBlogs))
  return (
    <ListLayout
      title="Writing"
      posts={posts.slice(0, POSTS_PER_PAGE)}
      pagination={{ currentPage: 1, totalPages: Math.ceil(posts.length / POSTS_PER_PAGE) }}
    />
  )
}
