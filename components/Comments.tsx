'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import siteMetadata from '@/data/siteMetadata'

/* Fetched only when a reader asks for the comments. */
const CommentsComponent = dynamic(() => import('pliny/comments').then((mod) => mod.Comments), {
  ssr: false,
  loading: () => <p className="text-muted">Loading comments…</p>,
})

export default function Comments({ slug }: { slug: string }) {
  const [loadComments, setLoadComments] = useState(false)
  if (!loadComments) {
    return (
      <button type="button" onClick={() => setLoadComments(true)} className="link min-h-11">
        Load comments
      </button>
    )
  }
  return (
    siteMetadata.comments && (
      <CommentsComponent commentsConfig={siteMetadata.comments} slug={slug} />
    )
  )
}
