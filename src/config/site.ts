/**
 * Single source of truth for the canonical origin.
 * codesandtags.io is the primary domain; other hosts (github.io, future .com/.ai)
 * must redirect here at the edge so search engines see one origin.
 */
export const SITE_URL = 'https://codesandtags.io' as const

export const absoluteUrl = (path = '/'): string =>
  new URL(path, SITE_URL).toString()

/**
 * Brand copy (EN). Source: brand repo `marca/bios-redes.md`.
 * Moves to `messages/en.json` / `messages/es.json` when i18n lands.
 */
export const BRAND = {
  name: 'codesandtags',
  author: 'Edwin Torres',
  role: 'Principal Engineer',
  tagline: 'Think like an architect, build with AI.',
  subtitle:
    'Principal Engineer writing about software architecture, system design and applied AI — and documenting the journey in public.',
  socialProof: '16 ADPList mentoring sessions across 7 countries in 2026.',
  description:
    'Software architecture, system design and applied AI by a Principal Engineer. Think like an architect, build with AI.',
  keywords: [
    'Edwin Torres',
    'codesandtags',
    'Software Architecture',
    'System Design',
    'Applied AI',
    'AI Agents',
    'Micro Frontends',
    'Real-time Data',
    'Staff Engineer',
    'Principal Engineer',
    'Engineering Mentoring',
  ],
} as const

export const DEFAULT_TITLE = `${BRAND.author} · ${BRAND.tagline}`
