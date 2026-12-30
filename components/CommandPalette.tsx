'use client'

import { ReactNode, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  KBarAnimator,
  KBarPortal,
  KBarPositioner,
  KBarProvider,
  KBarResults,
  KBarSearch,
  useKBar,
  useMatches,
  useRegisterActions,
  type Action,
} from 'kbar'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import { cn } from '@/lib/utils'

/* One entry under "Work". The layout builds the list, so the project texts stay out of the
   browser bundle. */
export interface WorkEntry {
  id: string
  name: string
  label: string
  keywords: string
  href: string
}

interface SearchDoc {
  path: string
  title: string
  summary?: string
  date: string
  tags?: string[]
}

/* Posts are registered lazily, the first time the palette opens. */
function PostActions() {
  const router = useRouter()
  const [actions, setActions] = useState<Action[]>([])
  const { visible } = useKBar((state) => ({ visible: state.visualState !== 'hidden' }))

  useEffect(() => {
    if (!visible || actions.length > 0) return
    let cancelled = false
    fetch('/search.json')
      .then((res) => {
        if (!res.ok) throw new Error(`search.json answered ${res.status}`)
        return res.json()
      })
      .then((docs: SearchDoc[]) => {
        if (cancelled) return
        setActions(
          docs.map((doc) => ({
            id: `post:${doc.path}`,
            name: doc.title,
            subtitle: doc.date.slice(0, 10),
            keywords: [doc.summary ?? '', ...(doc.tags ?? [])].join(' '),
            section: 'Writing',
            perform: () => router.push(`/${doc.path}`),
          }))
        )
      })
      .catch((error) => console.error('The posts are missing from the search:', error))
    return () => {
      cancelled = true
    }
  }, [visible, actions.length, router])

  useRegisterActions(actions, [actions])
  return null
}

function Results() {
  const { results } = useMatches()
  if (results.length === 0) {
    return (
      <p className="px-4 py-8 text-small text-muted">
        No matches. Try a page name, project, post title, or tag.
      </p>
    )
  }
  return (
    <KBarResults
      items={results}
      onRender={({ item, active }) =>
        typeof item === 'string' ? (
          <div className="px-4 pb-1.5 pt-4 font-mono text-xs font-medium text-muted">{item}</div>
        ) : (
          <div
            className={cn(
              'flex min-h-11 cursor-pointer items-center justify-between gap-4 border-l-2 px-4 text-small transition-colors',
              active
                ? 'border-accent bg-accent-soft text-ink'
                : 'border-transparent text-ink hover:bg-subtle'
            )}
          >
            <div className="flex min-w-0 items-baseline gap-3">
              <span className="truncate font-medium">{item.name}</span>
              {item.subtitle && (
                <span
                  className={cn(
                    'truncate font-mono text-xs tabular-nums',
                    active ? 'text-accent' : 'text-muted'
                  )}
                >
                  {item.subtitle}
                </span>
              )}
            </div>
            {item.shortcut?.length ? (
              <span className="hidden shrink-0 gap-1 sm:flex">
                {item.shortcut.map((key) => (
                  <kbd key={key} className="kbd">
                    {key}
                  </kbd>
                ))}
              </span>
            ) : null}
          </div>
        )
      }
    />
  )
}

export default function CommandPalette({
  work,
  children,
}: {
  work: WorkEntry[]
  children: ReactNode
}) {
  const router = useRouter()

  const actions = useMemo<Action[]>(() => {
    const pages: Action[] = headerNavLinks.map((link) => ({
      id: `page:${link.href}`,
      name: link.title,
      shortcut: ['g', link.key],
      keywords: `go ${link.title.toLowerCase()}`,
      section: 'Pages',
      perform: () => router.push(link.href),
    }))
    const links: Action[] = [
      {
        id: 'resume',
        name: 'Resume (PDF)',
        keywords: 'cv resume pdf',
        section: 'Links',
        perform: () => window.open('/resume.pdf', '_blank', 'noopener'),
      },
      {
        id: 'github',
        name: 'GitHub',
        subtitle: 'github.com/Sarb0Z',
        keywords: 'github code repos',
        section: 'Links',
        perform: () => window.open(siteMetadata.github ?? '', '_blank', 'noopener'),
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        keywords: 'linkedin profile',
        section: 'Links',
        perform: () => window.open(siteMetadata.linkedin ?? '', '_blank', 'noopener'),
      },
      {
        id: 'email',
        name: 'Email',
        subtitle: siteMetadata.email,
        keywords: 'email contact mail hire',
        section: 'Links',
        perform: () => window.location.assign(`mailto:${siteMetadata.email}`),
      },
    ]
    const projects: Action[] = work.map(({ id, name, label, keywords, href }) => ({
      id: `work:${id}`,
      name,
      subtitle: label,
      keywords,
      section: 'Work',
      perform: () =>
        href.startsWith('http') ? window.open(href, '_blank', 'noopener') : router.push(href),
    }))
    return [...pages, ...projects, ...links]
  }, [router, work])

  return (
    <KBarProvider
      actions={actions}
      options={{ enableHistory: false, animations: { enterMs: 0, exitMs: 0 } }}
    >
      <PostActions />
      <KBarPortal>
        <KBarPositioner className="z-50 bg-ink/30 p-4 backdrop-blur-[2px]">
          <KBarAnimator className="w-full max-w-xl overflow-hidden rounded-xl border border-rule bg-surface text-ink shadow-xl">
            <div role="dialog" aria-modal="true" aria-label="Search the site">
              <div className="flex items-center gap-3 border-b border-line px-4">
                <KBarSearch
                  defaultPlaceholder="Search pages, case studies, posts, or links..."
                  className="h-14 w-full border-0 bg-transparent p-0 text-body text-ink placeholder:text-muted focus:outline-none focus:ring-0"
                />
                <kbd className="kbd hidden sm:inline-flex">esc</kbd>
              </div>
              <div className="max-h-[60vh] overflow-y-auto pb-2">
                <Results />
              </div>
            </div>
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </KBarProvider>
  )
}
