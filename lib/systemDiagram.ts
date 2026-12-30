import { renderMermaidSVG } from 'beautiful-mermaid'

/*
 * A step's path lists what it marks in the diagram: a node id ("queue") or an edge ("api>queue").
 * An edge brings both of its ends along.
 */
export interface SystemStep {
  title: string
  text: string
  path: string[]
}

export interface System {
  /* Mermaid flowchart lines, without the "flowchart" header: the direction is chosen here. */
  flow: string
  steps: SystemStep[]
}

type Direction = 'LR' | 'TD'

/*
 * Node labels are 13px in the drawing's own units, and a drawing shrinks to fit its column. These
 * widths keep a label at 11px or more in the narrowest column that shows the drawing: 960px for the
 * wide one (a 1024px screen) and 320px for the tall one (a 360px phone).
 */
const MAX_WIDTH: Record<Direction, number> = { LR: 1134, TD: 378 }

/* How far a small drawing may grow past its own size. */
const MAX_SCALE = 1.25

/* The number of steps css/tailwind.css has a rule for. */
const MAX_STEPS = 5

export function drawSystem(slug: string, system: System) {
  if (system.steps.length > MAX_STEPS) {
    throw new Error(`${slug}: ${system.steps.length} steps, and the stylesheet marks ${MAX_STEPS}`)
  }
  return { wide: draw(slug, system, 'LR'), tall: draw(slug, system, 'TD') }
}

function draw(slug: string, { flow, steps }: System, direction: Direction): string {
  const svg = renderMermaidSVG(`flowchart ${direction}\n${flow}`, {
    padding: 2,
    nodeSpacing: direction === 'LR' ? 28 : 18,
    layerSpacing: 44,
  })
  const width = Number(svg.match(/viewBox="0 0 ([\d.]+) /)?.[1])
  assertReadable(slug, svg, width, direction)
  assertStepsExist(slug, svg, steps)

  return (
    withSteps(svg, steps)
      .replace(/<style>[\s\S]*?<\/style>/, '')
      /* The library's start arrow already points back, so reversing it again hides it under the box. */
      .replace('orient="auto-start-reverse"', 'orient="auto"')
      .replace(/arrowhead/g, `${slug}-${direction}-arrowhead`)
      .replace(/<rect([^>]*?)\s+rx="0"([^>]*?)>/g, '<rect$1 rx="6"$2>')
      .replace(/<rect([^>]*?)\s+ry="0"([^>]*?)>/g, '<rect$1 ry="6"$2>')
      .replace(/<svg [^>]*?viewBox="([^"]*)"[^>]*>/, (_, viewBox) => {
        const maxWidth = Math.round(width * MAX_SCALE)
        return `<svg viewBox="${viewBox}" style="max-width:${maxWidth}px;margin:0 auto" aria-hidden="true" focusable="false">`
      })
  )
}

function partsOf(path: string[]): Set<string> {
  return new Set(path.flatMap((part) => [part, ...part.split('>')]))
}

/* Writes on each box and line the numbers of the steps it belongs to, which the stylesheet reads. */
function withSteps(svg: string, steps: SystemStep[]): string {
  const parts = steps.map(({ path }) => partsOf(path))
  const tag = (attributes: string, part: string) => {
    const numbers = parts.flatMap((set, i) => (set.has(part) ? [i + 1] : []))
    return `${attributes} data-steps="${numbers.join(' ')}"`
  }
  return svg
    .replace(/class="node" data-id="([^"]+)"/g, (match, id) => tag(match, id))
    .replace(/class="edge" data-from="([^"]+)" data-to="([^"]+)"/g, (match, from, to) =>
      tag(match, `${from}>${to}`)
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
