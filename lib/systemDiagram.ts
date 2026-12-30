import { renderMermaidSVG } from 'beautiful-mermaid'
import { partsOf, type SystemStep } from './systemPath'

export interface System {
  /* Mermaid flowchart lines, without the "flowchart" header: the direction is chosen here. */
  flow: string
  steps: SystemStep[]
}

type Direction = 'LR' | 'TD'

/*
 * Node labels are 13px in the drawing's own units, and a drawing shrinks to fit the plate around it
 * (components/SystemTrace.tsx). These widths keep a label at 11px or more in the narrowest plate
 * that shows the drawing: 894px for the wide one (a 1024px screen) and 317px for the tall one (a
 * 375px phone).
 */
const MAX_WIDTH: Record<Direction, number> = { LR: 1056, TD: 374 }

/* How far a small drawing may grow past its own size. */
const MAX_SCALE = 1.25

export function drawSystem(slug: string, system: System) {
  return { wide: draw(slug, system, 'LR'), tall: draw(slug, system, 'TD') }
}

function draw(slug: string, { flow, steps }: System, direction: Direction): string {
  const svg = renderMermaidSVG(`flowchart ${direction}\n${flow}`, {
    padding: 6,
    nodeSpacing: direction === 'LR' ? 28 : 18,
    layerSpacing: 44,
  })
  const width = Number(svg.match(/viewBox="0 0 ([\d.]+) /)?.[1])
  assertReadable(slug, svg, width, direction)
  assertStepsExist(slug, svg, steps)

  return (
    svg
      .replace(/<style>[\s\S]*?<\/style>/, '')
      /* The library's start arrow already points back, so reversing it again hides it under the box. */
      .replace('orient="auto-start-reverse"', 'orient="auto"')
      .replace(/arrowhead/g, `${slug}-${direction}-arrowhead`)
      .replace(/<svg [^>]*?viewBox="([^"]*)"[^>]*>/, (_, viewBox) => {
        const maxWidth = Math.round(width * MAX_SCALE)
        return `<svg viewBox="${viewBox}" style="max-width:${maxWidth}px" aria-hidden="true" focusable="false">`
      })
  )
}

function assertReadable(slug: string, svg: string, width: number, direction: Direction) {
  if (svg.includes('class="edge-label"')) {
    throw new Error(`${slug}: edge labels are drawn too small to read; say it in a step instead`)
  }
  if (!(width <= MAX_WIDTH[direction])) {
    throw new Error(
      `${slug}: the ${direction} diagram is ${width}px, over ${MAX_WIDTH[direction]}px`
    )
  }
}

function assertStepsExist(slug: string, svg: string, steps: SystemStep[]) {
  const drawn = new Set([
    ...Array.from(svg.matchAll(/data-id="([^"]+)"/g), ([, id]) => id),
    ...Array.from(
      svg.matchAll(/data-from="([^"]+)" data-to="([^"]+)"/g),
      ([, a, b]) => `${a}>${b}`
    ),
  ])
  for (const step of steps) {
    const missing = Array.from(partsOf(step.path)).filter((part) => !drawn.has(part))
    if (missing.length > 0) {
      throw new Error(
        `${slug}: step "${step.title}" names ${missing.join(', ')}, not in the diagram`
      )
    }
  }
}
