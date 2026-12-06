/**
 * Single source of truth for the canonical origin.
 * codesandtags.io is the primary domain; other hosts (github.io, future .com/.ai)
 * must redirect here at the edge so search engines see one origin.
 */
export const SITE_URL = 'https://codesandtags.io' as const

export const absoluteUrl = (path = '/'): string =>
  new URL(path, SITE_URL).toString()
