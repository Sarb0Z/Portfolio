import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import caseStudies from '@/data/caseStudies'
import siteMetadata from '@/data/siteMetadata'

const PAGES = ['', 'projects', 'hire', 'experience', 'about', 'blog', 'tags']

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl
  const blogRoutes = allBlogs.map((post) => ({
    url: `${siteUrl}/${post.path}/`,
    lastModified: post.lastmod || post.date,
  }))

  const pages = [...PAGES, ...caseStudies.map(({ slug }) => `projects/${slug}`)]
  const routes = pages.map((route) => ({
    url: route ? `${siteUrl}/${route}/` : `${siteUrl}/`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...blogRoutes]
}
