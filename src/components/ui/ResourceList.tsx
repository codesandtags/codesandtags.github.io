'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import ResourceCard from '@/components/ui/ResourceCard'
import type { Resource, ResourceCategory } from '@/types/resource'

interface ResourceListProps {
  resources: Resource[]
  categories: ResourceCategory[]
}

export default function ResourceList({
  resources,
  categories,
}: ResourceListProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ResourceCategory | null>(null)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return resources.filter((resource) => {
      if (
        selectedCategory &&
        resource.frontmatter.category !== selectedCategory
      ) {
        return false
      }
      if (!q) return true
      const haystack = [
        resource.frontmatter.title,
        resource.frontmatter.description,
        resource.frontmatter.category,
        resource.frontmatter.format,
        ...resource.frontmatter.tags,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [resources, selectedCategory, query])

  return (
    <div className="space-y-8">
      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Category pills */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter resources by category"
        >
          <button
            onClick={() => setSelectedCategory(null)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200
              ${
                selectedCategory === null
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
              }`}
            aria-pressed={selectedCategory === null}
          >
            All resources
            <span className="text-xs opacity-70">({resources.length})</span>
          </button>

          {categories.map((category) => {
            const count = resources.filter(
              (r) => r.frontmatter.category === category
            ).length
            const isActive = selectedCategory === category

            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(isActive ? null : category)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200
                  ${
                    isActive
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
                  }`}
                aria-pressed={isActive}
              >
                {category}
                <span className="text-xs opacity-70">({count})</span>
                {isActive && <X className="h-3 w-3" />}
              </button>
            )
          })}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search templates..."
            aria-label="Search resources"
            className="w-full rounded-lg border border-border bg-background pl-9 pr-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((resource) => (
            <ResourceCard key={resource.slug} resource={resource} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center rounded-xl border border-dashed border-border">
          <p className="text-muted-foreground">
            No resources match your current filter.
          </p>
          <button
            onClick={() => {
              setSelectedCategory(null)
              setQuery('')
            }}
            className="mt-3 text-sm text-primary hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  )
}
