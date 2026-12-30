# Handoff

Read this first in a fresh session opened in `~/Projects/Portfolio`: how the site is put together, the facts every
page must agree with, and the UI rules. This repository is public, so nothing private belongs in this file.

## 1. The site

**Live at https://sarbz.com**, deployed by `.github/workflows/deploy-gh-pages.yml` about two minutes after each push to
`main`. The look is **editorial with terminal touches**: serif headings, mono facts and numbers, one orange accent.

It speaks to employers first. `/hire` is the one page for clients.

- **Case studies** are data: one typed file each in `data/caseStudies/`, in the order of its `index.ts`. The page is
  `app/projects/[slug]/page.tsx`. `featured` ones show their diagram on the home page.
- **System diagrams** are Mermaid source inside each case study. `lib/systemDiagram.ts` draws them at build time, wide
  and tall, and fails the build on a step that names a missing node or edge, on an edge label, and on a drawing too
  wide for 11px text. `components/SystemTrace.tsx` lights up the path of the chosen step. The drawing has no styles of
  its own: `.system-diagram` in `css/tailwind.css` defines every variable it reads.
- **Smaller projects** are in `data/projectsData.ts` and link to GitHub (`components/ProjectLog.tsx`).
- **Command palette** on Cmd/Ctrl+K (`components/CommandPalette.tsx`): pages, case studies, projects, posts (loaded from
  `search.json` on first open), links and the theme. `g` then a letter jumps to a page; the letters are in
  `data/headerNavLinks.ts`, beside the header and phone menu entries.
- **Experience** is a changelog (`data/experienceData.ts`), **About** is `data/authors/sarbz.mdx`.
- `components/Link.tsx` treats an address with a file extension as a plain anchor, so `/resume.pdf` is not prefetched.

## 2. Facts (the only content allowed on the site)

Every claim traces to Abdul's own notes, a project's README, or what he says directly. Do not invent projects, numbers
or scope.

- **Name:** Abdul Rafay Zahid. **Positioning:** backend and systems engineer, about three years of experience.
- **Base:** Karachi, Pakistan, UTC+5. Works Gulf (GMT+4) and European hours.
- **Stance:** open to work, fully remote via EOR or contract, or relocating where the employer sponsors the visa. Takes
  client projects from $40 an hour, shown on `/hire` only.
- **Contacts:** `sarbzga@gmail.com` is the public email; never publish the phone number. GitHub `github.com/Sarb0Z`,
  LinkedIn `linkedin.com/in/abdul-rafay-zahid`, resume at `/resume.pdf`.
- **Now:** Softaims (since May 2025) and, part-time, founding engineer at Incura (since August 2026). Learning Rust by
  building a terminal music player, which has no public repository to link.
- **Case studies:** client work is described in functional blocks only: no code, hostnames, account details, or data
  vendors.
- **instudi.com** now shows a different product, so nothing links to it.
- **Public repositories shown:** colloid-swarm, WARPO, npi-discovery-service, EmotionRecognitionModel,
  balloon-game-8086, music-tools, candycrush.
- **Education:** BS Computer Science, FAST NUCES Lahore, 2020 to 2024. Deputy Head of Conferences, Softec 2022; founder of
  the World Affairs Society at Karachi Grammar School (Renaissance 19).
- **Posts:** `silent-integration-failure` and `openrouter-routing-vs-data-residency` are reproduced LinkedIn posts; their
  wording is his.

## 3. Technical facts and build recipe

- Next.js 14 app router, `output: 'export'` static site, Contentlayer 2 for MDX,
  Tailwind 3, pliny utilities (search via kbar, formatDate). Deployed to GitHub Pages
  by the workflow on push to `main`; CNAME `sarbz.com`.
- **Node 24** (`.nvmrc`, which CI reads too). Build:
  `fnm use && yarn install --immutable && yarn build:static`
  Output in `out/`, with the RSS feeds that `scripts/postbuild.mjs` adds after the export. Serve locally with
  `python3 -m http.server 4173 --directory out`.
- **Prettier is a build gate:** `next build` runs eslint with `prettier/prettier` as an
  error, so run `yarn prettier --write <files>` before building or the build fails on
  formatting alone. Config: no semicolons, single quotes, width 100.
- **Type gate:** `siteMetadata.github`/`.linkedin` are typed `string | undefined`; pass
  `?? ''` to components that want `string`.
- **Screenshots:** Playwright is not a dependency of this repo. Use the agent's browser tool, or
  `npx playwright screenshot`, against the local server.
- **Fonts:** `next/font/google` in `app/layout.tsx`, fetched at build time (needs
  network; CI has it). Currently Inter, Instrument Serif (normal + italic), JetBrains
  Mono, exposed as `--font-inter`, `--font-instrument-serif`, `--font-jetbrains-mono`.
- **Pushing:** commit as `Sarb0Z <93070907+Sarb0Z@users.noreply.github.com>`, which this clone already does. Try
  `git push origin main` first. If it answers 403, git is signed in as another GitHub account; push with
  `git push "https://x-access-token:$(gh auth token --user Sarb0Z)@github.com/Sarb0Z/Portfolio.git" main`.
- **Social image:** `public/static/images/og.png` (1200x630); `siteMetadata.socialBanner` points at it.
- **Bookmarks** (`app/bookmarks/*`, `lib/raindrop.ts`) need `RAINDROP_ACCESS_TOKEN` at build time.

## 4. UI/UX requirements

### Hard rules

- No fabricated content. Every claim on the page maps to section 2.
- No em-dashes anywhere in copy. No "tech chips" or badge walls (Abdul dislikes chip
  lists on his resume; the same applies here). Stack goes in a plain mono line.
- Both light and dark mode must work; dark is the default theme
  (`siteMetadata.theme`). Never hardcode gray/zinc/blue; use tokens.
- Static export only. No server components that fetch at request time, no API routes.
- Mobile first-class: check 390px width, not just 1280px.
- Keep the existing routes and slugs (`/`, `/projects`, `/projects/<slug>`, `/hire`, `/blog`, `/blog/<slug>`,
  `/tags`, `/tags/<tag>`, `/experience`, `/about`, `/bookmarks`, `/resume.pdf`).
- Contentlayer frontmatter for posts: `title`, `date`, `tags`, `summary`, `draft`,
  `authors: ['sarbz']`, `layout` (PostSimple or PostLayout).
- Performance: no third-party image services in the critical path. Diagrams and covers are inline SVG.
- Accessibility: visible focus rings, semantic headings, alt text on the portrait,
  reduced-motion respected (a `.rise` helper exists and honours it).

### The look

Instrument Serif for headings, Inter for body text, JetBrains Mono for dates, labels and numbers, hairline dividers and
generous space. Tokens are in `css/tailwind.css` (`--paper`, `--surface`, `--ink`, `--muted`, `--line`, `--accent`) and
`tailwind.config.js` exposes them as `bg-paper`, `text-ink`, `border-line/15`. Shared pieces are in
`components/design.tsx`. Numbers are the hero of each project, set large in mono.

Never: blinking cursors that never stop, scanlines, fake shells, ASCII portraits, or anything that slows first paint.

### Verification checklist before pushing any redesign

1. `yarn prettier --write` on changed files, then `yarn build:static` exits 0.
2. Serve `out/` and screenshot `/`, `/projects/`, every case study, `/hire/`, `/experience/`, `/about/`,
   `/blog/`, one post, `/tags/`, `/404.html` at 1280px and 390px, dark AND light.
3. Grep the built HTML for the old email (`abdulrafay972`) and for em-dashes; both must
   be zero.
4. Click every link in the header, footer, and hero; `/resume.pdf` must return 200.
5. Push to `main` as section 3 says, wait for the Pages run
   (`gh run list -R Sarb0Z/Portfolio --workflow "Deploy to GitHub Pages" --limit 1`),
   then curl the live pages for a phrase from the new copy.

## 5. Related, outside this repo

- The GitHub profile README is in `Sarb0Z/Sarb0Z`; the
  six profile pins still need a manual "Customize your pins" click (no API exists):
  colloid-swarm, WARPO, npi-discovery-service, EmotionRecognitionModel,
  balloon-game-8086, music-tools.
- `colloid-swarm` had a `.github/README.md` shadowing its real README on GitHub; fixed.
