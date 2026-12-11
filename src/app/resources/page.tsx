import type { Metadata } from 'next'
import { Layers } from 'lucide-react'
import { getAllResources } from '@/lib/resources'
import ResourceList from '@/components/ui/ResourceList'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Resources & Templates',
  description:
    'Free software architecture templates, checklists, and engineering resources by Edwin Torres — ready to copy or drop straight into your repository.',
  openGraph: {
    type: 'website',
    title: 'Resources & Templates | codesandtags',
    description:
      'Free software architecture templates, checklists, and engineering resources ready to drop into your repository.',
    url: '/resources',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resources & Templates | codesandtags',
    description:
      'Free software architecture templates, checklists, and engineering resources ready to drop into your repository.',
    creator: '@codesandtags',
  },
  alternates: {
    canonical: '/resources',
  },
}

export default async function ResourcesPage() {
  const resources = await getAllResources()
  const categories = [
    ...new Set(resources.map((r) => r.frontmatter.category)),
  ].sort()

  return (
    <>
      <div className="min-h-screen">
        {/* Hero header */}
        <section className="relative border-b border-border bg-gradient-to-b from-primary/5 via-background to-background">
          <div className="container mx-auto px-4 py-20 max-w-6xl">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Layers className="h-4 w-4" />
                Templates &amp; Resources
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
                Resources
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Battle-tested architecture templates, checklists, and prompts
                shared in my videos and articles — ready to copy or drop
                straight into your repo.{' '}
                <span className="text-foreground font-medium">
                  {resources.length}{' '}
                  {resources.length === 1 ? 'resource' : 'resources'} available.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Resource listing */}
        <section className="container mx-auto px-4 py-12 max-w-6xl">
          <ResourceList resources={resources} categories={categories} />
        </section>
      </div>

      <Footer />
    </>
  )
}
