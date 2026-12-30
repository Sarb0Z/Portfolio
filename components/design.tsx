import { ReactNode } from 'react'
import Link from './Link'
import { cn } from '@/lib/utils'

/* A page's opening: its title, and a sentence or two at reading size. */
export function Opening({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div>
      <h1 className="max-w-[20ch] text-display">{title}</h1>
      {children && <div className="mt-6 max-w-prose text-heading">{children}</div>}
    </div>
  )
}

/*
 * A section under a rule. On wide screens its title stands beside the content. `wide` puts the
 * title above instead, for a diagram that needs the full width.
 */
export function Section({
  title,
  wide = false,
  children,
}: {
  title: string
  wide?: boolean
  children: ReactNode
}) {
  return (
    <section
      className={cn(
        'mt-16 border-t border-ink pt-5 lg:mt-24',
        !wide && 'lg:grid lg:grid-cols-page lg:gap-x-8'
      )}
    >
      <h2 className="text-heading font-bold">{title}</h2>
      <div className={cn('mt-6 min-w-0', !wide && 'lg:mt-0')}>{children}</div>
    </section>
  )
}

const ROW_TITLE = {
  large: 'text-statement',
  medium: 'text-heading font-semibold',
  small: 'font-semibold',
}

/*
 * One entry of a ruled list: a title, and what stands under it. With `href` the whole row is the
 * link, and the marker runs over its title.
 */
export function Row({
  title,
  href,
  size = 'large',
  children,
}: {
  title: string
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
      <h3 className={ROW_TITLE[size]}>
        {href ? (
          <Link href={href} className="after:absolute after:inset-0">
            <span className="row-title">{title}</span>
          </Link>
        ) : (
          title
        )}
      </h3>
      {children && <div className={cn('mt-2 max-w-prose', href && 'text-muted')}>{children}</div>}
    </li>
  )
}

/* Short facts, one per line, on the same two columns as a section. */
export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-[6rem_1fr] gap-y-1.5 text-small lg:grid-cols-page lg:gap-x-8">
      {items.map(([name, value]) => (
        <div key={name} className="contents">
          <dt className="text-muted">{name}</dt>
          <dd className="min-w-0">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/* The one filled button on a page: the thing most visitors came for. */
export function Button({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center rounded bg-ink px-4 font-semibold text-paper duration-150 hover:underline hover:underline-offset-4 motion-safe:transition-transform motion-safe:active:scale-[0.98] print:bg-transparent print:px-0 print:text-ink print:underline"
    >
      {children}
    </Link>
  )
}

/* A plain link with a full-size touch target, for the row beside a button. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link inline-flex min-h-11 items-center">
      {children}
    </Link>
  )
}
