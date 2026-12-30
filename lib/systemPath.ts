/*
 * A step's path lists what it lights up in a system diagram: a node id ("queue") or an edge
 * ("api>queue"). An edge brings both of its ends along.
 */
export interface SystemStep {
  title: string
  text: string
  path: string[]
}

export function partsOf(path: string[]): Set<string> {
  return new Set(path.flatMap((part) => [part, ...part.split('>')]))
}
