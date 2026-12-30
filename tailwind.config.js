// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')

const ink = 'rgb(var(--ink))'
const muted = 'rgb(var(--muted))'
const line = 'rgb(var(--ink) / 0.14)'

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
    './data/**/*.{js,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
      },
      /* The whole scale. lib/utils.ts lists these names too, so class merging knows them. */
      fontSize: {
        display: [
          'clamp(2.25rem, 1.35rem + 3.9vw, 4rem)',
          { lineHeight: '1.04', letterSpacing: '-0.035em', fontWeight: '700' },
        ],
        statement: [
          'clamp(1.375rem, 1.2rem + 0.75vw, 1.875rem)',
          { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' },
        ],
        heading: ['1.5rem', { lineHeight: '1.3', letterSpacing: '-0.012em' }],
        body: ['1.0625rem', { lineHeight: '1.6' }],
        small: ['0.9375rem', { lineHeight: '1.55' }],
      },
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        mark: 'rgb(var(--mark) / <alpha-value>)',
        line,
      },
      maxWidth: {
        site: '68rem',
        prose: '40rem',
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
            '--tw-prose-lead': ink,
            '--tw-prose-links': ink,
            '--tw-prose-bold': ink,
            '--tw-prose-counters': muted,
            '--tw-prose-bullets': muted,
            '--tw-prose-hr': line,
            '--tw-prose-quotes': ink,
            '--tw-prose-quote-borders': ink,
            '--tw-prose-captions': muted,
            '--tw-prose-code': ink,
            '--tw-prose-pre-code': ink,
            '--tw-prose-pre-bg': 'transparent',
            '--tw-prose-th-borders': ink,
            '--tw-prose-td-borders': line,
            fontSize: '1.0625rem',
            lineHeight: '1.65',
            maxWidth: '40rem',
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
