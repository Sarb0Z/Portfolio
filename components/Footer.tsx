import headerNavLinks from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'
import { TextLink } from './design'

const ELSEWHERE = [
  { href: `mailto:${siteMetadata.email}`, title: siteMetadata.email },
  { href: siteMetadata.github ?? '', title: 'GitHub' },
  { href: siteMetadata.linkedin ?? '', title: 'LinkedIn' },
  { href: '/resume.pdf', title: 'Resume (PDF)' },
  { href: '/feed.xml', title: 'RSS' },
]

export default function Footer() {
  return (
    <footer className="mx-auto mt-20 w-full max-w-site px-5 pb-12 md:px-8 lg:mt-28 print:hidden">
      <div className="border-t border-ink pt-3 text-small lg:grid lg:grid-cols-page lg:gap-x-8">
        <p className="flex min-h-11 items-center self-start font-bold">{siteMetadata.author}</p>
        <div>
          <FooterLinks links={headerNavLinks.filter((link) => link.href !== '/')} />
          <FooterLinks links={ELSEWHERE} />
          <p className="mt-3 text-muted">
            Karachi, UTC+5. &copy; {new Date().getFullYear()} {siteMetadata.author}
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterLinks({ links }: { links: { href: string; title: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {links.map(({ href, title }) => (
        <li key={href}>
          <TextLink href={href}>{title}</TextLink>
        </li>
      ))}
    </ul>
  )
}
