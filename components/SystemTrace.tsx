import { drawSystem, type System } from '@/lib/systemDiagram'

/*
 * A system diagram and the steps through it. The steps are radio buttons, and css/tailwind.css marks
 * the parts of the checked one, so this works with no script. The drawings are hidden from screen
 * readers: the steps say the same thing in words, and all of them stay readable there even when a
 * phone shows only the chosen one.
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
  return (
    <fieldset className="trace min-w-0">
      <legend className="mb-3 max-w-prose text-muted">
        Choose a step, and the parts of {name} that do it turn yellow.
      </legend>
      <div className="flex flex-wrap gap-x-5 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-x-8">
        {system.steps.map(({ title, text }, i) => (
          <div key={title} className="step group contents lg:block">
            <label className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline-offset-4 hover:underline">
              <input
                type="radio"
                name={`${slug}-step`}
                defaultChecked={i === 0}
                aria-describedby={`${slug}-step-${i}`}
                className="peer sr-only"
              />
              <span className="peer-checked:marked peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink">
                {title}
              </span>
            </label>
            <p
              id={`${slug}-step-${i}`}
              className="sr-only order-last basis-full text-small group-has-[:checked]:not-sr-only group-has-[:checked]:min-h-[4.4rem] lg:not-sr-only lg:group-has-[:checked]:min-h-0"
            >
              {text}
            </p>
          </div>
        ))}
      </div>
      <div
        className="system-diagram mt-10 hidden lg:block"
        dangerouslySetInnerHTML={{ __html: wide }}
      />
      <div className="system-diagram mt-6 lg:hidden" dangerouslySetInnerHTML={{ __html: tall }} />
    </fieldset>
  )
}
