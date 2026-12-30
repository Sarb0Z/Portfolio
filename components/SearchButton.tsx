'use client'

import { useKBar } from 'kbar'
import { Search } from 'lucide-react'

export default function SearchButton() {
  const { query } = useKBar()

  return (
    <button
      type="button"
      onClick={query.toggle}
      aria-label="Search the site"
      title="Search (Cmd or Ctrl + K)"
      className="inline-flex h-11 w-11 items-center justify-center md:-mr-3"
    >
      <Search size={19} aria-hidden />
    </button>
  )
}
