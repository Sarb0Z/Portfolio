'use client'

import { usePathname } from 'next/navigation'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks, { isCurrent } from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import SearchButton from './SearchButton'
import { cn } from '@/lib/utils'

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="mx-auto flex w-full max-w-site items-center justify-between px-5 py-4 md:px-8 md:py-6 print:hidden">
      <Link href="/" className="inline-flex min-h-11 items-center font-bold">
        {siteMetadata.headerTitle}
      </Link>
      <div className="flex items-center gap-1 md:gap-6">
        <nav className="hidden gap-6 text-small md:flex" aria-label="Primary">
          {headerNavLinks
            .filter((link) => !link.menuOnly)
            .map((link) => {
              const current = isCurrent(pathname, link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? 'page' : undefined}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  <span className={cn(current && 'marked')}>{link.title}</span>
                </Link>
              )
            })}
        </nav>
        <SearchButton />
        <MobileNav />
      </div>
    </header>
  )
}
