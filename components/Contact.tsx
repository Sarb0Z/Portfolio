import siteMetadata from '@/data/siteMetadata'
import { Button, Section, TextLink } from './design'

/* The end of a page that invites an email. */
export default function Contact({ question, subject }: { question: string; subject?: string }) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : ''
  const mailto = `mailto:${siteMetadata.email}${query}`
  return (
    <Section title="Contact">
      <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
        <p className="max-w-[34ch] text-statement text-ink">{question}</p>
        <p className="mt-2 text-small text-muted">
          Usually reply within a day, Karachi time (UTC+5). Gulf and EU hours.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Button href={mailto}>{siteMetadata.email}</Button>
          <TextLink href={siteMetadata.linkedin ?? ''}>LinkedIn</TextLink>
          <TextLink href={siteMetadata.github ?? ''}>GitHub</TextLink>
        </div>
      </div>
    </Section>
  )
}
