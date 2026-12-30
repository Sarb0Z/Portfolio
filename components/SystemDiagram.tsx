import { drawSystem, type System } from '@/lib/systemDiagram'

/*
 * Drawn at build time, once per orientation, and swapped by CSS. The drawings are hidden from
 * screen readers: the steps beside them say the same thing in words.
 */
export default function SystemDiagram({ slug, system }: { slug: string; system: System }) {
  const { wide, tall } = drawSystem(slug, system)
  return (
    <>
      <div className="system-diagram hidden lg:block" dangerouslySetInnerHTML={{ __html: wide }} />
      <div className="system-diagram lg:hidden" dangerouslySetInnerHTML={{ __html: tall }} />
    </>
  )
}
