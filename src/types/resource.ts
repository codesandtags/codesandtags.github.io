export type ResourceCategory =
  | 'Template'
  | 'Checklist'
  | 'Prompt'
  | 'Guide'
  | 'Architecture'

export interface ResourceFrontmatter {
  title: string
  description: string
  category: ResourceCategory
  format: string
  date: string
  updatedAt?: string
  tags: string[]
  featured?: boolean
  draft?: boolean
  /** Public path to the downloadable file, e.g. "/resources/0001-adr-template.md" */
  downloadFile?: string
  /** Suggested download filename, e.g. "0001-adr-template.md" */
  filename?: string
  /** Shiki language identifier for raw template preview, e.g. "markdown", "yaml" */
  language?: string
  /** Optional URL to the companion video or episode */
  episodeUrl?: string
}

export interface Resource {
  slug: string
  frontmatter: ResourceFrontmatter
  /** Raw text content of `downloadFile` when present (for inline preview & copy) */
  rawContent?: string
}
