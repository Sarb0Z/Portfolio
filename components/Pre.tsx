'use client'

import { ComponentPropsWithoutRef, useEffect, useRef, useState } from 'react'

const LABELS = { idle: 'Copy', copied: 'Copied', failed: 'Failed' }
const RESET_MS = 2000

/* A code block with a button that copies it. */
export default function Pre(props: ComponentPropsWithoutRef<'pre'>) {
  const block = useRef<HTMLPreElement>(null)
  const [state, setState] = useState<keyof typeof LABELS>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), RESET_MS)
    return () => clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(block.current?.textContent ?? '')
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-line bg-subtle/80">
      <div className="flex items-center justify-end border-b border-line px-3 py-1">
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-9 items-center rounded px-2 font-mono text-xs text-muted transition-colors hover:bg-surface hover:text-ink"
        >
          <span aria-live="polite">{LABELS[state]}</span>
          <span className="sr-only"> code</span>
        </button>
      </div>
      <div className="p-4">
        {/* Focusable, so that the arrow keys can scroll a long line. */}
        <pre {...props} ref={block} tabIndex={0} />
      </div>
    </div>
  )
}
