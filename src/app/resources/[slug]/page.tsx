import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  Calendar,
  Download,
  ExternalLink,
  FileCode2,
  Tag,
} from 'lucide-react'
import { getAllResources, getResourceBySlug } from '@/lib/resources'
import { CodeBlock } from '@/components/ui/code-block'
import { Button } from '@/components/ui/button'
import Footer from '@/components/ui/Footer'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const resources = await getAllResources()
  return resources.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const resource = await getResourceBySlug(slug).catch(() => null)
  if (!resource) return {}

  const { title, description, tags, date, updatedAt } = resource.frontmatter

  return {
    title,
    description,
    keywords: tags,
    alternates: { canonical: `/resources/${slug}` },
    openGraph: {
      type: 'article',
      title: `${title} | codesandtags`,
      description,
      url: `/resources/${slug}`,
      publishedTime: date,
      modifiedTime: updatedAt,
      authors: ['Edwin Torres'],
      tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | codesandtags`,
      description,
      creator: '@codesandtags',
    },
  }
}

export default async function ResourceDetailPage({ params }: Props) {
  const { slug } = await params

  let resource
  try {
    resource = await getResourceBySlug(slug)
  } catch {
    notFound()
  }

  let ResourceContent: React.ComponentType
  try {
    const mod = await import(`@/content/resources/${slug}.mdx`)
    ResourceContent = mod.default as React.ComponentType
  } catch {
    notFound()
  }

  const {
    title,
    description,
    category,
    format,
    date,
    tags,
    downloadFile,
    filename,
    language = 'markdown',
    episodeUrl,
  } = resource.frontmatter

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <>
      <div className="min-h-screen">
        {/* Back navigation */}
        <div className="container mx-auto px-4 pt-8 max-w-3xl">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to Resources
          </Link>
        </div>

        <article className="container mx-auto px-4 py-8 max-w-3xl">
          {/* Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
                <FileCode2 className="h-3.5 w-3.5" />
                {category}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono bg-muted text-muted-foreground border border-border">
                {format}
              </span>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground"
                >
                  <Tag className="h-3 w-3" />
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight mb-4">
              {title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {description}
            </p>

            {/* Action bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
              <div className="flex flex-wrap items-center gap-3">
                {downloadFile && (
                  <Button asChild>
                    <a href={downloadFile} download={filename ?? true}>
                      <Download className="h-4 w-4" />
                      Download {filename ?? format}
                    </a>
                  </Button>
                )}
                {episodeUrl && (
                  <Button variant="outline" asChild>
                    <a
                      href={episodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Watch episode
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>

              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <time dateTime={date}>{formattedDate}</time>
              </span>
            </div>
          </header>

          {/* Raw downloadable template preview */}
          {resource.rawContent && (
            <section className="mb-10">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Template Preview{filename ? ` · ${filename}` : ''}
                </h2>
              </div>
              <CodeBlock>
                <code className={`language-${language}`}>
                  {resource.rawContent}
                </code>
              </CodeBlock>
            </section>
          )}

          {/* MDX body */}
          <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-code:text-primary prose-pre:bg-transparent prose-pre:p-0">
            <ResourceContent />
          </div>

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-border flex items-center justify-between gap-4">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
              All resources
            </Link>
            {downloadFile && (
              <a
                href={downloadFile}
                download={filename ?? true}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                <Download className="h-4 w-4" />
                Download {filename ?? format}
              </a>
            )}
          </footer>
        </article>
      </div>

      <Footer />
    </>
  )
}
