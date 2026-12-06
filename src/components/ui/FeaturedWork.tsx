import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { CodeCanvas } from '@/components/canvas/CodeCanvas'

/** Content pillars from the brand book (marca/pilares.md). */
type Pillar = 'architecture' | 'ai' | 'career'

interface FeaturedItem {
  title: string
  description: string
  pillar: Pillar
  href: string
  period: string
}

const PILLAR_STYLES: Record<Pillar, { label: string; className: string }> = {
  architecture: { label: 'architecture', className: 'bg-ct-teal text-ct-ink-on-teal' },
  ai: { label: 'applied-ai', className: 'bg-ct-ember text-ct-on-signal' },
  career: { label: 'career', className: 'bg-ct-signal text-ct-on-signal' },
}

const featuredItems: FeaturedItem[] = [
  {
    title: 'Principal Full-Stack Engineer at Questrade',
    description:
      'Driving architectural strategy and development using Micro Frontends and Angular.',
    pillar: 'career',
    href: '/experience',
    period: '2026 – present',
  },
  {
    title: 'Senior Frontend Developer at HelloFresh',
    description:
      'Leading frontend development for Factor Form in the US Market, driving end-to-end development of critical features.',
    pillar: 'career',
    href: '/experience',
    period: '2025 – 2026',
  },
  {
    title: 'Micro Frontend Architecture Implementation',
    description:
      'Successfully integrated Micro Frontend architecture into seven key applications, achieving 40% reduction in development time.',
    pillar: 'architecture',
    href: '/experience',
    period: '2017 – 2021',
  },
  {
    title: 'Backstage on Anthos Implementation',
    description:
      'Enhanced Developer Experience for 200+ engineers globally, resulting in 20% increase in developer productivity.',
    pillar: 'architecture',
    href: '/experience',
    period: '2021 – 2024',
  },
]

/** Figma-style selection handles shown on hover/focus. */
const HANDLE_POSITIONS = [
  '-left-[3px] -top-[3px]',
  '-right-[3px] -top-[3px]',
  '-left-[3px] -bottom-[3px]',
  '-right-[3px] -bottom-[3px]',
] as const

export default function FeaturedWork() {
  return (
    <CodeCanvas className="border-t border-ct-line py-20" aria-labelledby="featured-work-title">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <header className="mb-12 text-center">
            <p className="mb-3 font-mono text-sm text-ct-signal-text">
              {'// featured work'}
            </p>
            <h2 id="featured-work-title" className="mb-4 text-3xl font-bold text-ct-ink">
              Featured Work
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-ct-ink-muted">
              Architecture decisions at scale, the systems behind them and what
              they changed
            </p>
          </header>

          <ul className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredItems.map((item) => {
              const pillar = PILLAR_STYLES[item.pillar]
              return (
                <li key={item.title} className="flex">
                  <Link
                    href={item.href}
                    className="group relative flex w-full cursor-pointer flex-col rounded-ct-md border border-ct-line bg-ct-surface/95 p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ct-signal focus-visible:border-ct-signal focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    {HANDLE_POSITIONS.map((pos) => (
                      <span
                        key={pos}
                        aria-hidden="true"
                        className={`pointer-events-none absolute ${pos} h-[6px] w-[6px] border border-ct-signal bg-ct-ground opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100`}
                      />
                    ))}

                    <div className="mb-4 flex items-center justify-between gap-3 font-mono text-xs">
                      <span className={`rounded-full px-2.5 py-1 font-medium ${pillar.className}`}>
                        {pillar.label}
                      </span>
                      <span className="text-ct-ink-muted">{item.period}</span>
                    </div>

                    <h3 className="mb-2 text-lg font-semibold text-ct-ink">{item.title}</h3>
                    <p className="mb-6 text-sm leading-relaxed text-ct-ink-muted">
                      {item.description}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 font-mono text-sm text-ct-signal-text">
                      learn more
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="text-center">
            <Link
              href="/experience"
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View full experience
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </CodeCanvas>
  )
}
