import { ReactNode } from 'react'
import Link from './Link'
import { cn } from '@/lib/utils'

/* A page's opening: optional metadata eyebrow, H1 title, and a short intro. */
export function Opening({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: ReactNode
  title: string
  children?: ReactNode
}) {
  return (
    <div>
      {eyebrow && (
        <div className="mb-4 font-mono text-xs font-medium tracking-wide text-muted">{eyebrow}</div>
      )}
      <h1 className="max-w-[22ch] text-display text-ink">{title}</h1>
      {children && (
        <div className="mt-5 max-w-prose text-[1.125rem] leading-[1.6] text-muted">{children}</div>
      )}
    </div>
  )
}

/*
 * A section under a hairline rule. On wide screens its title (and optional side link) stands in a
 * 14rem left rail beside the content. `wide` puts the heading above for full-width diagrams.
 */
export function Section({
  title,
  action,
  wide = false,
  children,
}: {
  title: string
  action?: ReactNode
  wide?: boolean
  children: ReactNode
}) {
  return (
    <section
      className={cn(
        'mt-16 border-t border-line pt-8 lg:mt-20 lg:pt-10',
        !wide && 'lg:grid lg:grid-cols-page lg:gap-x-10'
      )}
    >
      <div
        className={cn(
          wide ? 'flex flex-wrap items-baseline justify-between gap-4' : 'mb-6 lg:mb-0'
        )}
      >
        <h2 className="text-body font-semibold text-ink">{title}</h2>
        {action && <div className={cn(!wide && 'mt-2', 'text-small')}>{action}</div>}
      </div>
      <div className={cn('min-w-0', wide && 'mt-6')}>{children}</div>
    </section>
  )
}

const ROW_TITLE = {
  large: 'text-statement text-ink',
  medium: 'text-heading font-semibold text-ink',
  small: 'text-body font-semibold text-ink',
}

/*
 * One entry of a ruled list. When `href` is set the whole row is clickable via a stretched link.
 * `meta` renders right-aligned monospace text (year, date, metric) alongside the title.
 */
export function Row({
  title,
  meta,
  href,
  size = 'large',
  children,
}: {
  title: string
  meta?: ReactNode
  href?: string
  size?: keyof typeof ROW_TITLE
  children?: ReactNode
}) {
  return (
    <li
      className={cn(
        'border-b border-line py-6 first:pt-0 last:border-b-0 last:pb-0',
        href && 'row relative'
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 sm:flex-nowrap">
        <h3 className={cn('min-w-0', ROW_TITLE[size])}>
          {href ? (
            <Link href={href} className="after:absolute after:inset-0">
              <span className="row-title">{title}</span>
            </Link>
          ) : (
            title
          )}
        </h3>
        {meta && (
          <div className="min-w-0 max-w-full font-mono text-xs tabular-nums text-muted sm:shrink-0 sm:whitespace-nowrap">
            {meta}
          </div>
        )}
      </div>
      {children && (
        <div className={cn('mt-2 max-w-prose text-muted', href && 'text-[0.96875rem]')}>
          {children}
        </div>
      )}
    </li>
  )
}

/* Monospace metric badge (used in case study headers, lists, and hero proof). */
export function MetricBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex max-w-full flex-wrap items-center rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-ink">
      {children}
    </span>
  )
}

/* Plain middot-separated stack line (avoids noisy chip/badge walls). */
export function StackTags({ items, limit }: { items: string[]; limit?: number }) {
  const shown = limit ? items.slice(0, limit) : items
  const extra = limit && items.length > limit ? items.length - limit : 0
  const label = extra > 0 ? `${shown.join(' · ')} · +${extra}` : shown.join(' · ')
  return (
    <p className="font-mono text-xs text-muted" aria-label="Technologies">
      {label}
    </p>
  )
}

/* Short key/value facts grid with crisp monospace labels. */
export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="space-y-3 text-small sm:space-y-2.5">
      {items.map(([name, value]) => (
        <div key={name} className="grid grid-cols-1 gap-0.5 sm:grid-cols-[8rem_1fr] sm:gap-x-4">
          <dt className="font-mono text-xs leading-6 text-muted">{name}</dt>
          <dd className="min-w-0 text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/* Primary or secondary action button with explicit foreground/background pairing. */
export function Button({
  href,
  variant = 'primary',
  children,
}: {
  href: string
  variant?: 'primary' | 'secondary'
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex min-h-11 items-center rounded-md px-4 text-small font-medium transition-colors duration-150 motion-safe:transition-transform motion-safe:active:scale-[0.98]',
        variant === 'primary'
          ? 'bg-ink text-surface hover:bg-ink/85 print:bg-transparent print:px-0 print:text-ink print:underline'
          : 'border border-rule bg-surface text-ink hover:border-ink/40 hover:bg-subtle print:hidden'
      )}
    >
      {children}
    </Link>
  )
}

/* A plain link with a full-size touch target, for rows beside buttons or section footers. */
export function TextLink({
  href,
  accent = false,
  children,
}: {
  href: string
  accent?: boolean
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(
        accent ? 'accent-link' : 'link',
        'inline-flex min-h-11 items-center text-small'
      )}
    >
      {children}
    </Link>
  )
}
