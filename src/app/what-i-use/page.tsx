import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'

import { CodeCanvas } from '@/components/canvas/CodeCanvas'
import Footer from '@/components/ui/Footer'
import {
  USES_CHANGELOG,
  USES_UPDATED_AT,
  USE_SECTIONS,
  type UseItem,
} from '@/content/uses'

const TITLE = 'What I use'
const DESCRIPTION =
  'The AI agents, editors, diagram tools and hardware Edwin Torres uses to think like an architect and build with AI.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/what-i-use' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/what-i-use' },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const monthFormatter = new Intl.DateTimeFormat('en', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

const formatMonth = (isoMonth: string): string =>
  monthFormatter.format(new Date(`${isoMonth}-01T00:00:00Z`))

function UseCard({ item }: { item: UseItem }) {
  const body = (
    <>
      <div className="mb-1 flex items-center justify-between gap-3">
        <h3 className="font-semibold text-ct-ink">{item.name}</h3>
        {item.href && (
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-ct-ink-muted transition-colors group-hover:text-ct-signal"
          />
        )}
      </div>
      <p className="text-sm leading-relaxed text-ct-ink-muted">{item.role}</p>
    </>
  )

  const base =
    'group block h-full rounded-ct-md border border-ct-line bg-ct-surface/95 p-5'

  if (!item.href) return <div className={base}>{body}</div>

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} cursor-pointer transition-colors hover:border-ct-signal focus-visible:border-ct-signal focus-visible:outline-none`}
    >
      {body}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export default function WhatIUsePage() {
  return (
    <>
      <CodeCanvas variant="ambient" className="pb-20 pt-24" aria-labelledby="uses-title">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <header className="mb-16 text-center">
              <p className="mb-3 font-mono text-sm text-ct-signal-text">{'// uses'}</p>
              <h1 id="uses-title" className="mb-4 text-4xl font-bold text-ct-ink sm:text-5xl">
                {TITLE}
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-ct-ink-muted">
                The tools behind the work: agents and models to build with AI,
                and plain diagrams to think like an architect.
              </p>
              <p className="mt-4 font-mono text-xs text-ct-ink-muted">
                Last updated: {formatMonth(USES_UPDATED_AT)}
              </p>
            </header>

            <div className="space-y-14">
              {USE_SECTIONS.map((section) => (
                <section key={section.id} aria-labelledby={`uses-${section.id}`}>
                  <p className="mb-1 font-mono text-xs text-ct-signal-text">{section.eyebrow}</p>
                  <h2
                    id={`uses-${section.id}`}
                    className="mb-5 text-2xl font-bold text-ct-ink"
                  >
                    {section.title}
                  </h2>
                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {section.items.map((item) => (
                      <li key={item.name}>
                        <UseCard item={item} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <section
              aria-labelledby="uses-changelog"
              className="mt-16 rounded-ct-md border border-ct-line bg-ct-surface/95 p-6"
            >
              <h2 id="uses-changelog" className="mb-4 font-mono text-sm text-ct-signal-text">
                {'// changelog'}
              </h2>
              <ul className="space-y-3">
                {USES_CHANGELOG.map((change) => (
                  <li key={change.month} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                    <time
                      dateTime={change.month}
                      className="shrink-0 font-mono text-xs leading-6 text-ct-ink-muted"
                    >
                      {formatMonth(change.month)}
                    </time>
                    <p className="text-sm leading-6 text-ct-ink">{change.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </CodeCanvas>
      <Footer />
    </>
  )
}
