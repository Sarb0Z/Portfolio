import Cover from './Cover'
import { ArrowLink } from './design'
import type { Project } from '@/data/projectsData'

/*
 * Log listing: one line per project the way `ls -l` reads (year, kind, name, blurb, the
 * number), expanding in place to the diagram and the full story. Native <details>, so it
 * works without JavaScript and is keyboard accessible for free.
 */
export default function ProjectLog({ projects }: { projects: Project[] }) {
  return (
    <ol className="border-t hairline">
      {projects.map((project) => (
        <li key={project.id} className="border-b hairline">
          <details className="group/row">
            <summary className="grid cursor-pointer list-none grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 py-4 [&::-webkit-details-marker]:hidden md:grid-cols-[3.5rem_6.5rem_1fr_auto_1rem]">
              <span className="font-mono text-xs tabular-nums text-muted">{project.year}</span>
              <span className="hidden font-mono text-xs text-muted md:inline">
                {project.kind.toLowerCase()}
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-medium leading-snug text-ink transition-colors group-hover/row:text-accent">
                  {project.title}
                </span>
                <span className="mt-0.5 block text-sm text-muted">{project.blurb}</span>
              </span>
              <span className="hidden font-mono text-xs tabular-nums text-accent sm:inline">
                {project.label}
              </span>
              <span
                aria-hidden
                className="hidden justify-self-end font-mono text-xs text-muted transition-transform group-open/row:rotate-90 md:inline"
              >
                &rsaquo;
              </span>
            </summary>
            <div className="grid gap-6 pb-8 md:grid-cols-12 md:gap-10 md:pl-[11rem]">
              <div className="md:col-span-5">
                <Cover variant={project.cover} label={project.label} />
              </div>
              <div className="md:col-span-7">
                <p className="text-[15px] leading-relaxed text-ink/85">{project.description}</p>
                <p className="mt-4 font-mono text-xs text-muted">
                  stack: {project.stack.join(', ')}
                </p>
                <ArrowLink href={project.href} className="mt-4">
                  View on GitHub
                </ArrowLink>
              </div>
            </div>
          </details>
        </li>
      ))}
    </ol>
  )
}
