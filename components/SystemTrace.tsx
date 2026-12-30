import { drawSystem, type System } from '@/lib/systemDiagram'
import SystemTraceInteractive from './SystemTraceInteractive'

/*
 * Server wrapper so beautiful-mermaid runs only at build time and never enters the client bundle.
 */
export default function SystemTrace({
  slug,
  name,
  system,
}: {
  slug: string
  name: string
  system: System
}) {
  const { wide, tall } = drawSystem(slug, system)
  const steps = system.steps.map(({ title, text }) => ({ title, text }))
  return <SystemTraceInteractive slug={slug} name={name} steps={steps} wide={wide} tall={tall} />
}
