'use client'

import { useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'

interface StepView {
  title: string
  text: string
}

export default function SystemTraceInteractive({
  slug,
  name,
  steps,
  wide,
  tall,
}: {
  slug: string
  name: string
  steps: StepView[]
  wide: string
  tall: string
}) {
  const [active, setActive] = useState(0)

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % steps.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + steps.length) % steps.length
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = steps.length - 1
    } else {
      return
    }
    event.preventDefault()
    setActive(next)
    document.getElementById(`${slug}-tab-${next}`)?.focus()
  }

  return (
    <div
      className="trace overflow-hidden rounded-xl border border-line bg-surface"
      data-active-step={active + 1}
      aria-label={`${name} architecture walkthrough`}
    >
      <div
        role="tablist"
        aria-label={`${name} flow steps`}
        className="flex flex-wrap gap-1.5 border-b border-line bg-subtle/80 p-2"
      >
        {steps.map(({ title }, i) => {
          const selected = i === active
          return (
            <button
              key={title}
              id={`${slug}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${slug}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className={cn(
                'inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-small',
                selected
                  ? 'bg-ink font-medium text-surface shadow-sm'
                  : 'text-muted hover:bg-surface hover:text-ink'
              )}
            >
              <span
                className={cn(
                  'font-mono text-xs tabular-nums',
                  selected ? 'text-surface/80' : 'text-muted'
                )}
              >
                0{i + 1}
              </span>
              <span>{title}</span>
            </button>
          )
        })}
      </div>

      <div className="border-b border-line bg-surface px-5 py-4">
        {steps.map(({ title, text }, i) => (
          <p
            key={title}
            id={`${slug}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${slug}-tab-${i}`}
            hidden={i !== active}
            className="max-w-prose text-small text-ink"
          >
            {text}
          </p>
        ))}
      </div>

      <div className="bg-paper px-4 py-6 sm:px-8 sm:py-8">
        <div
          className="system-diagram mx-auto hidden lg:block"
          dangerouslySetInnerHTML={{ __html: wide }}
        />
        <div
          className="system-diagram mx-auto lg:hidden"
          dangerouslySetInnerHTML={{ __html: tall }}
        />
      </div>
    </div>
  )
}
