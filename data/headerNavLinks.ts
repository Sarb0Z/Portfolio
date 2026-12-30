interface NavLink {
  href: string
  title: string
  /* The second key of the palette shortcut: g, then this. */
  key: string
  /* Listed in the phone menu and the palette, but not in the header bar. */
  menuOnly?: boolean
}

const headerNavLinks: NavLink[] = [
  { href: '/', title: 'Home', key: 'h', menuOnly: true },
  { href: '/projects', title: 'Work', key: 'w' },
  { href: '/blog', title: 'Writing', key: 'b' },
  { href: '/experience', title: 'Experience', key: 'e' },
  { href: '/about', title: 'About', key: 'a' },
  { href: '/hire', title: 'Work with me', key: 'c' },
  { href: '/bookmarks', title: 'Bookmarks', key: 'k', menuOnly: true },
]

/* Whether a page belongs to a link's section: a case study counts as Work, a topic as Writing. */
export function isCurrent(pathname: string, href: string): boolean {
  const path = pathname.replace(/\/$/, '').replace(/^\/tags\b/, '/blog') || '/'
  return path === href || (href !== '/' && path.startsWith(`${href}/`))
}

export default headerNavLinks
