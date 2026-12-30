'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import headerNavLinks, { isCurrent } from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'
import Link from './Link'
import { TextLink } from './design'
import { cn } from '@/lib/utils'

/*
 * A native modal dialog: the browser handles Escape, keeps focus inside and gives it back. Only the
 * button is limited to narrow screens: a dialog hidden while open would still block the page.
 */
export default function MobileNav() {
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()

  const close = () => dialog.current?.close()

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-subtle md:hidden"
      >
        <Menu size={20} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto overscroll-contain bg-paper px-5 py-3 text-ink open:flex"
      >
        <div className="flex items-center justify-between border-b border-line pb-3">
          <span className="text-small font-semibold text-ink">{siteMetadata.headerTitle}</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-subtle"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <nav className="mt-6" aria-label="Menu">
          <ul className="divide-y divide-line">
            {headerNavLinks.map((link) => {
              const current = isCurrent(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={current ? 'page' : undefined}
                    className={cn(
                      'flex min-h-14 items-center justify-between rounded-md px-2 text-heading font-medium transition-colors',
                      current ? 'bg-accent-soft text-accent' : 'text-ink hover:bg-subtle'
                    )}
                  >
                    <span>{link.title}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="mt-auto flex flex-wrap gap-x-6 border-t border-line pt-6">
          <TextLink href={`mailto:${siteMetadata.email}`}>{siteMetadata.email}</TextLink>
          <TextLink href="/resume.pdf">Resume (PDF)</TextLink>
        </div>
      </dialog>
    </>
  )
}
