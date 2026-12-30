'use client'

import { ComponentPropsWithoutRef, useEffect, useRef, useState } from 'react'

const LABELS = { idle: 'Copy', copied: 'Copied', failed: 'Could not copy' }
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
    <div className="my-8 border border-line">
      <div className="flex justify-end px-4">
        <button type="button" onClick={copy} className="link min-h-11 text-small">
          <span aria-live="polite">{LABELS[state]}</span>
          <span className="sr-only"> code</span>
        </button>
      </div>
      <div className="px-4 pb-4">
        {/* Focusable, so that the arrow keys can scroll a long line. */}
        <pre {...props} ref={block} tabIndex={0} />
      </div>
    </div>
  )
}
