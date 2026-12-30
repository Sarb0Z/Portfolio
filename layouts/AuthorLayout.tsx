import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import Image from '@/components/Image'
import { Button, Facts, Opening, TextLink } from '@/components/design'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, linkedin, github } = content

  return (
    <>
      <Opening title={name}>
        <p>
          {occupation}
          {company ? `, ${company}` : ''}
        </p>
      </Opening>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1">
        <Button href="/resume.pdf">Resume (PDF)</Button>
        <TextLink href={github ?? ''}>GitHub</TextLink>
        <TextLink href={linkedin ?? ''}>LinkedIn</TextLink>
        <TextLink href={`mailto:${email}`}>{email}</TextLink>
      </div>
      <div className="mt-10">
        <Facts
          items={[
            ['Base', 'Karachi, Pakistan, UTC+5'],
            ['Hours', 'Gulf and EU hours'],
            ['Open to', 'Remote via EOR or contract, sponsored relocation'],
            ['Degree', 'BS Computer Science, FAST NUCES, 2024'],
            ['Experience', 'About three years'],
          ]}
        />
      </div>
      <div className="mt-16 border-t border-ink pt-8 lg:mt-24 lg:grid lg:grid-cols-page lg:gap-x-8">
        {avatar && (
          <Image
            src={avatar}
            alt={name}
            width={448}
            height={448}
            className="mb-8 h-40 w-40 rounded-full"
          />
        )}
        <div className="prose">{children}</div>
      </div>
    </>
  )
}
