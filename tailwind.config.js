// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')

const ink = 'rgb(var(--ink))'
const muted = 'rgb(var(--muted))'
const accent = 'rgb(var(--accent))'
const line = 'rgb(var(--ink) / 0.11)'
const rule = 'rgb(var(--ink) / 0.22)'

/** @type {import("tailwindcss/types").Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './layouts/**/*.{js,ts,jsx,tsx}',
    './data/**/*.mdx',
    './data/**/*.{js,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
        mono: ['var(--font-mono)', ...fontFamily.mono],
      },
      /* The whole scale. lib/utils.ts lists these names too, so class merging knows them. */
      fontSize: {
        display: [
          'clamp(2.2rem, 1.35rem + 3.2vw, 3.5rem)',
          { lineHeight: '1.08', letterSpacing: '-0.032em', fontWeight: '700' },
        ],
        statement: [
          'clamp(1.25rem, 1.1rem + 0.5vw, 1.55rem)',
          { lineHeight: '1.28', letterSpacing: '-0.018em', fontWeight: '600' },
        ],
        heading: ['1.25rem', { lineHeight: '1.38', letterSpacing: '-0.012em' }],
        body: ['1rem', { lineHeight: '1.65' }],
        small: ['0.875rem', { lineHeight: '1.55' }],
      },
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        subtle: 'rgb(var(--subtle) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-soft': 'rgb(var(--accent-soft) / <alpha-value>)',
        line,
        rule,
      },
      maxWidth: {
        site: '68rem',
        prose: '42rem',
      },
      /* A section's title, and its content beside it. */
      gridTemplateColumns: {
        page: '14rem 1fr',
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': ink,
            '--tw-prose-headings': ink,
            '--tw-prose-lead': muted,
            '--tw-prose-links': accent,
            '--tw-prose-bold': ink,
            '--tw-prose-counters': muted,
            '--tw-prose-bullets': muted,
            '--tw-prose-hr': line,
            '--tw-prose-quotes': ink,
            '--tw-prose-quote-borders': accent,
            '--tw-prose-captions': muted,
            '--tw-prose-code': ink,
            '--tw-prose-pre-code': ink,
            '--tw-prose-pre-bg': 'transparent',
            '--tw-prose-th-borders': rule,
            '--tw-prose-td-borders': line,
            fontSize: '1rem',
            lineHeight: '1.7',
            maxWidth: '42rem',
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
