'use client'

import { useRef } from 'react'
import Link from './Link'
import headerNavLinks from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'
import { usePathname } from 'next/navigation'
import { Menu, Search, X } from 'lucide-react'
import { useKBar } from 'kbar'
import { cn } from '@/lib/utils'

/* A native modal dialog: the browser handles Escape, keeps focus inside and gives it back. */
const MobileNav = () => {
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  const { query } = useKBar()

  const close = () => dialog.current?.close()

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="rounded-full p-2 text-ink hover:text-accent"
      >
        <Menu size={22} />
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col bg-paper text-ink open:flex"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b hairline px-5">
          <span className="display text-2xl">Menu</span>
          <button
            type="button"
            className="rounded-full p-2 hover:text-accent"
            aria-label="Close menu"
            onClick={close}
          >
            <X size={22} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="divide-y divide-line/15">
            {headerNavLinks.map((route, i) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  onClick={close}
                  className={cn(
                    'flex items-baseline justify-between py-4',
                    pathname === route.href ? 'text-accent' : 'text-ink'
                  )}
                >
                  <span className="display text-3xl">{route.title}</span>
                  <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t hairline px-5 py-4">
          <button
            type="button"
            onClick={() => {
              close()
              query.toggle()
            }}
            className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-accent"
          >
            <Search size={14} />
            Jump to a page or post
          </button>
        </div>
        <div className="border-t hairline px-5 py-5 text-sm text-muted">
          <a href={`mailto:${siteMetadata.email}`} className="link-underline">
            {siteMetadata.email}
          </a>
          <span className="mx-2">&middot;</span>
          <a href="/resume.pdf" className="link-underline">
            Resume
          </a>
        </div>
      </dialog>
    </>
  )
}

export default MobileNav
