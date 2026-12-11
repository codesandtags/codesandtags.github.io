import { readdir, readFile } from 'fs/promises'
import path from 'path'
import { load as yamlLoad } from 'js-yaml'
import type {
  Resource,
  ResourceCategory,
  ResourceFrontmatter,
} from '@/types/resource'

const RESOURCES_DIR = path.join(process.cwd(), 'src', 'content', 'resources')
const PUBLIC_DIR = path.join(process.cwd(), 'public')

const VALID_CATEGORIES = new Set<ResourceCategory>([
  'Template',
  'Checklist',
  'Prompt',
  'Guide',
  'Architecture',
])

function parseFrontmatter(source: string): {
  data: Record<string, unknown>
  content: string
} {
  const match = source.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n?([\s\S]*)/)
  if (!match) return { data: {}, content: source }

  return {
    data: (yamlLoad(match[1]) ?? {}) as Record<string, unknown>,
    content: match[2],
  }
}

function validateResourceFrontmatter(
  slug: string,
  data: Record<string, unknown>
): ResourceFrontmatter {
  if (typeof data.title !== 'string' || !data.title.trim()) {
    throw new Error(`[resources] "${slug}" is missing a valid "title"`)
  }
  if (typeof data.description !== 'string' || !data.description.trim()) {
    throw new Error(`[resources] "${slug}" is missing a valid "description"`)
  }
  if (typeof data.date !== 'string' || !data.date.trim()) {
    throw new Error(`[resources] "${slug}" is missing a valid "date"`)
  }

  const category =
    typeof data.category === 'string' &&
    VALID_CATEGORIES.has(data.category as ResourceCategory)
      ? (data.category as ResourceCategory)
      : 'Template'

  const tags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === 'string')
    : []

  return {
    title: data.title,
    description: data.description,
    category,
    format: typeof data.format === 'string' ? data.format : 'Markdown',
    date: data.date,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : undefined,
    tags,
    featured: Boolean(data.featured),
    draft: Boolean(data.draft),
    downloadFile:
      typeof data.downloadFile === 'string' ? data.downloadFile : undefined,
    filename: typeof data.filename === 'string' ? data.filename : undefined,
    language: typeof data.language === 'string' ? data.language : undefined,
    episodeUrl:
      typeof data.episodeUrl === 'string' ? data.episodeUrl : undefined,
  }
}

async function readDownloadableContent(
  downloadFile?: string
): Promise<string | undefined> {
  if (!downloadFile || !downloadFile.startsWith('/')) return undefined
  const resolved = path.join(PUBLIC_DIR, downloadFile.replace(/^\/+/, ''))
  if (!resolved.startsWith(PUBLIC_DIR)) return undefined
  try {
    return await readFile(resolved, 'utf-8')
  } catch {
    return undefined
  }
}

/**
 * Returns all published (draft: false) resources sorted featured-first, then newest-first.
 */
export async function getAllResources(): Promise<Resource[]> {
  let files: string[]
  try {
    files = (await readdir(RESOURCES_DIR)).filter((f) => /\.mdx?$/.test(f))
  } catch {
    return []
  }

  const resources = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx?$/, '')
      const source = await readFile(path.join(RESOURCES_DIR, file), 'utf-8')
      const { data } = parseFrontmatter(source)
      const frontmatter = validateResourceFrontmatter(slug, data)

      return {
        slug,
        frontmatter,
      } satisfies Resource
    })
  )

  return resources
    .filter((r) => !r.frontmatter.draft)
    .sort((a, b) => {
      if (a.frontmatter.featured !== b.frontmatter.featured) {
        return a.frontmatter.featured ? -1 : 1
      }
      return (
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
      )
    })
}

/**
 * Returns a single resource by slug, including the raw content of its downloadable file if present.
 */
export async function getResourceBySlug(slug: string): Promise<Resource> {
  const filePath = path.join(RESOURCES_DIR, `${slug}.mdx`)
  const source = await readFile(filePath, 'utf-8')
  const { data } = parseFrontmatter(source)
  const frontmatter = validateResourceFrontmatter(slug, data)
  const rawContent = await readDownloadableContent(frontmatter.downloadFile)

  return {
    slug,
    frontmatter,
    rawContent,
  }
}
