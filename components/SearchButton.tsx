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
      className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted transition-colors hover:bg-subtle hover:text-ink md:h-9 md:w-auto md:gap-2 md:border md:border-line md:bg-surface md:px-3 md:text-small md:hover:border-rule"
    >
      <Search size={16} aria-hidden />
      <span className="hidden md:inline">Search</span>
      <kbd className="kbd hidden md:inline-flex">⌘K</kbd>
    </button>
  )
}
