import tagData from 'app/tag-data.json'
import Link from './Link'
import { cn } from '@/lib/utils'

/* Every tag, the most used first. tag-data.json holds them as slugs; `current` is one too. */
export default function Topics({ current }: { current?: string }) {
  const tags = Object.entries(tagData as Record<string, number>).sort(([, a], [, b]) => b - a)
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map(([tag, count]) => {
        const active = tag === current
        return (
          <li key={tag}>
            <Link
              href={`/tags/${tag}`}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'inline-flex min-h-10 items-center gap-1.5 rounded-md border px-3 text-small transition-colors',
                active
                  ? 'border-accent bg-accent-soft font-medium text-accent'
                  : 'border-line bg-surface text-ink hover:border-rule hover:bg-subtle'
              )}
            >
              <span>{tag.replaceAll('-', ' ')}</span>
              <span
                className={cn(
                  'font-mono text-xs tabular-nums',
                  active ? 'text-accent' : 'text-muted'
                )}
              >
                {count}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
