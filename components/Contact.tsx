import siteMetadata from '@/data/siteMetadata'
import { Section, TextLink } from './design'

/* The end of a page that asks for an email. */
export default function Contact({ question, subject }: { question: string; subject?: string }) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : ''
  return (
    <Section title="Get in touch">
      <p className="max-w-[28ch] text-statement">{question}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-4 text-muted">
        <TextLink href={`mailto:${siteMetadata.email}${query}`}>
          <span className="text-ink">{siteMetadata.email}</span>
        </TextLink>
        I reply within a day, Karachi time.
      </p>
    </Section>
  )
}
