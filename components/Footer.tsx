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
    <footer className="mx-auto mt-20 w-full max-w-site px-5 pb-12 md:px-8 lg:mt-24 print:hidden">
      <div className="border-t border-line pt-8 text-small lg:grid lg:grid-cols-page lg:gap-x-10">
        <div>
          <p className="font-semibold text-ink">{siteMetadata.author}</p>
          <p className="mt-1 font-mono text-xs text-muted">Karachi, UTC+5</p>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-8 sm:max-w-md sm:grid-cols-2 lg:mt-0">
          <div>
            <p className="mb-1 font-mono text-xs font-medium text-muted">Site</p>
            <ul>
              {headerNavLinks
                .filter((link) => link.href !== '/')
                .map(({ href, title }) => (
                  <li key={href}>
                    <TextLink href={href}>{title}</TextLink>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs font-medium text-muted">Elsewhere</p>
            <ul>
              {ELSEWHERE.map(({ href, title }) => (
                <li key={href}>
                  <TextLink href={href}>{title}</TextLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-10 font-mono text-xs text-muted">
        &copy; {new Date().getFullYear()} {siteMetadata.author} · sarbz.com
      </p>
    </footer>
  )
}
