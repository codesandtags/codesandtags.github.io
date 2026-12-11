import Link from 'next/link'
import { ArrowRight, Download, FileCode2, Tag } from 'lucide-react'
import type { Resource } from '@/types/resource'

interface ResourceCardProps {
  resource: Resource
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const { slug, frontmatter } = resource
  const {
    title,
    description,
    category,
    format,
    tags,
    featured,
    downloadFile,
    filename,
  } = frontmatter

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Category + Format badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
              <FileCode2 className="h-3.5 w-3.5" />
              {category}
            </span>
            {featured && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-foreground border border-border">
                Featured
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-muted-foreground px-2 py-0.5 rounded bg-muted">
            {format}
          </span>
        </div>

        {/* Title */}
        <Link href={`/resources/${slug}`} className="block group/title">
          <h2 className="text-lg font-bold leading-snug text-foreground group-hover/title:text-primary transition-colors duration-200 line-clamp-2">
            {title}
          </h2>
        </Link>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground"
              >
                <Tag className="h-3 w-3" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-border text-xs">
          <Link
            href={`/resources/${slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline group/link"
          >
            View &amp; copy
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </Link>

          {downloadFile && (
            <a
              href={downloadFile}
              download={filename ?? true}
              className="inline-flex items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
