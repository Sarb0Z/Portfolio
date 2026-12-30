'use client'

import { usePathname } from 'next/navigation'
import headerNavLinks, { isCurrent } from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'
import Link from './Link'
import SearchButton from './SearchButton'
import MobileNav from './MobileNav'
import { cn } from '@/lib/utils'

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex w-full max-w-site items-center justify-between px-5 py-3 md:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-small font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          {siteMetadata.headerTitle}
        </Link>
        <div className="flex items-center gap-1 md:gap-4">
          <nav className="hidden items-center gap-1 text-small md:flex" aria-label="Primary">
            {headerNavLinks
              .filter((link) => !link.menuOnly)
              .map((link) => {
                const current = isCurrent(pathname, link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={current ? 'page' : undefined}
                    className={cn(
                      'inline-flex min-h-10 items-center rounded-md px-2.5 transition-colors duration-150',
                      current
                        ? 'bg-accent-soft font-medium text-accent'
                        : 'text-muted hover:bg-subtle hover:text-ink'
                    )}
                  >
                    {link.title}
                  </Link>
                )
              })}
          </nav>
          <SearchButton />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
