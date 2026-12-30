import tagData from 'app/tag-data.json'
import Link from './Link'
import { cn } from '@/lib/utils'

/* Every tag, the most used first. tag-data.json holds them as slugs; `current` is one too. */
export default function Topics({ current }: { current?: string }) {
  const tags = Object.entries(tagData as Record<string, number>).sort(([, a], [, b]) => b - a)
  return (
    <ul className="-mt-2 flex flex-wrap gap-x-6">
      {tags.map(([tag]) => (
        <li key={tag}>
          <Link
            href={`/tags/${tag}`}
            aria-current={tag === current ? 'page' : undefined}
            className="inline-flex min-h-11 items-center"
          >
            <span className={cn(tag === current ? 'marked' : 'link')}>
              {tag.replaceAll('-', ' ')}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
