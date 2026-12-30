# Portfolio

The site of Abdul Rafay Zahid at [sarbz.com](https://sarbz.com): case studies, writing, experience and a page for clients. A static Next.js export on GitHub Pages.

## What is on it

- **Case studies** (`/projects/<slug>`): the problem, a system diagram you can step through, what was built, the decisions and the result
- **Work** (`/projects`): every case study, then the smaller projects
- **Work with me** (`/hire`): what I take on, the rate and how to start
- **Writing** (`/blog`): MDX posts with tags and an RSS feed
- **Experience**, **About** and **Bookmarks**
- A command palette on Cmd/Ctrl+K, and light and dark themes

## Add a case study

1. Add a file to `data/caseStudies/` that exports a `CaseStudy` (`types.ts` says what each field holds).
2. List it in `data/caseStudies/index.ts`. The order there is the order on the site.

Its `system` is a [Mermaid](https://mermaid.js.org) flowchart, drawn at build time by [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid): left to right on wide screens, top to bottom on phones. Each step names the nodes (`queue`) and edges (`api>queue`) it lights up. The build fails when a step names something the diagram lacks, or when the diagram is too wide for its labels to be read.

## Stack

Next.js 14 (App Router), TypeScript, Tailwind CSS, Contentlayer for MDX, Yarn 3.

## Run it

```bash
yarn install
yarn dev
```

`yarn build:static` writes the site to `out/`, and a push to `main` deploys it. `.env.example` lists the optional settings.
