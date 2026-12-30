import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import Image from '@/components/Image'
import { Button, Opening, TextLink } from '@/components/design'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

const quickFacts: [string, string][] = [
  ['Base', 'Karachi, Pakistan (UTC+5)'],
  ['Hours', 'Gulf and EU hours'],
  ['Open to', 'Remote (EOR / contract) or sponsored relocation'],
  ['Degree', 'BS Computer Science, FAST NUCES, 2024'],
  ['Experience', 'About 3 years'],
]

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, linkedin, github } = content

  return (
    <>
      <Opening eyebrow="Profile" title={name}>
        <p>
          {occupation}
          {company ? `, ${company}` : ''}
        </p>
      </Opening>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Button href="/resume.pdf">Resume (PDF)</Button>
        <Button href={`mailto:${email}`} variant="secondary">
          {email}
        </Button>
        <div className="flex items-center gap-4 pl-1">
          <TextLink href={github ?? ''}>GitHub</TextLink>
          <TextLink href={linkedin ?? ''}>LinkedIn</TextLink>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-line pt-10 lg:mt-16 lg:grid-cols-[17rem_1fr] lg:gap-x-12">
        <aside className="self-start lg:sticky lg:top-24">
          <div className="rounded-xl border border-line bg-surface p-5">
            {avatar && (
              <Image
                src={avatar}
                alt={name}
                width={448}
                height={448}
                className="mb-5 h-28 w-28 rounded-xl border border-line object-cover"
              />
            )}
            <dl className="space-y-3 text-small">
              {quickFacts.map(([label, value]) => (
                <div
                  key={label}
                  className="border-t border-line pt-2.5 first:border-t-0 first:pt-0"
                >
                  <dt className="font-mono text-xs text-muted">{label}</dt>
                  <dd className="mt-0.5 text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
        <div className="prose min-w-0">{children}</div>
      </div>
    </>
  )
}
