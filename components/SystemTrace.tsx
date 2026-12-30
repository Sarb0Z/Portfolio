'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'
import { partsOf, type SystemStep } from '@/lib/systemPath'
import { cn } from '@/lib/utils'

/* Wraps a drawn diagram (children) with its steps; choosing a step lights up its path. */
export default function SystemTrace({
  steps,
  children,
}: {
  steps: SystemStep[]
  children: ReactNode
}) {
  const [active, setActive] = useState<number | null>(null)
  const plate = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const on = active === null ? new Set<string>() : partsOf(steps[active].path)
    plate.current?.querySelectorAll<SVGElement>('.node, .edge').forEach((part) => {
      const { id, from, to } = part.dataset
      part.toggleAttribute('data-on', on.has(id ?? `${from}>${to}`))
    })
  }, [active, steps])

  const toggle = (step: number) => setActive((current) => (current === step ? null : step))

  return (
    <div>
      <div className="rounded-lg border hairline bg-surface">
        {/* On a phone the steps sit below the fold, so touch gets a shortcut beside the drawing.
            The list below holds the same buttons for the keyboard and screen readers. */}
        <div
          aria-hidden
          className="flex min-h-14 items-center gap-1 border-b hairline px-3 lg:hidden"
        >
          {steps.map((step, i) => (
            <button
              key={step.title}
              type="button"
              tabIndex={-1}
              onClick={() => toggle(i)}
              className={cn(
                'h-11 w-11 rounded-full font-mono text-sm tabular-nums transition-colors',
                active === i ? 'bg-accent text-accent-ink' : 'text-muted hover:text-accent'
              )}
            >
              {i + 1}
            </button>
          ))}
          <span className="ml-auto truncate pl-2 text-sm text-ink">
            {active === null ? 'Tap a step' : steps[active].title}
          </span>
        </div>
        <div
          ref={plate}
          data-tracing={active === null ? undefined : ''}
          className="px-2 py-8 sm:px-4 lg:px-8 lg:py-12"
        >
          {children}
        </div>
      </div>

      <ol className="mt-2 grid lg:auto-cols-fr lg:grid-flow-col lg:gap-6">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={cn(
              'relative border-b py-5 transition-colors hairline lg:border-b-0 lg:border-t-2',
              active === i && 'border-accent'
            )}
          >
            <button
              type="button"
              aria-pressed={active === i}
              onClick={() => toggle(i)}
              className={cn(
                'flex items-baseline gap-3 text-left font-medium transition-colors after:absolute after:inset-0 hover:text-accent',
                active === i ? 'text-accent' : 'text-ink'
              )}
            >
              <span className="font-mono text-xs tabular-nums text-accent">{i + 1}</span>
              {step.title}
            </button>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
