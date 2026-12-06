/**
 * /what-i-use data. Only list tools confirmed by Edwin; keep `UPDATED_AT`
 * and `USES_CHANGELOG` current whenever an item is added or dropped.
 */

export type UseSectionId = 'ai' | 'editor' | 'diagrams' | 'hardware' | 'learning'

export interface UseItem {
  name: string
  /** One line: what it does in the workflow. */
  role: string
  href?: string
}

export interface UseSection {
  id: UseSectionId
  title: string
  /** Mono eyebrow shown above the title, e.g. `// ai & agents`. */
  eyebrow: string
  items: readonly UseItem[]
}

export interface UseChange {
  /** ISO month, e.g. `2026-12`. */
  month: string
  summary: string
}

export const USES_UPDATED_AT = '2026-12' as const

export const USE_SECTIONS: readonly UseSection[] = [
  {
    id: 'ai',
    title: 'AI & agents',
    eyebrow: '// build with ai',
    items: [
      {
        name: 'Claude Code',
        role: 'Agentic coding in the terminal and in the editor.',
        href: 'https://claude.com/claude-code',
      },
      {
        name: 'Antigravity',
        role: 'Agent-first IDE for larger, multi-step coding tasks.',
        href: 'https://antigravity.google',
      },
      {
        name: 'Cursor',
        role: 'AI-native editor for day-to-day coding.',
        href: 'https://cursor.com',
      },
      {
        name: 'Gemini',
        role: 'Research, long-context reading and second opinions.',
        href: 'https://gemini.google.com',
      },
      {
        name: 'MCP servers',
        role: 'Connect agents to my tools and data through the Model Context Protocol.',
        href: 'https://modelcontextprotocol.io',
      },
      {
        name: 'Ollama',
        role: 'Run open models locally from the command line.',
        href: 'https://ollama.com',
      },
      {
        name: 'LM Studio',
        role: 'Try and compare local models with a desktop UI.',
        href: 'https://lmstudio.ai',
      },
    ],
  },
  {
    id: 'editor',
    title: 'Editor & terminal',
    eyebrow: '// where the code happens',
    items: [
      {
        name: 'Visual Studio Code',
        role: 'My main editor since moving from IntelliJ.',
        href: 'https://code.visualstudio.com',
      },
      {
        name: 'Ghostty',
        role: 'Fast, minimal terminal for local development.',
        href: 'https://ghostty.org',
      },
      {
        name: 'Docker',
        role: 'Local containers and Kubernetes pods.',
        href: 'https://www.docker.com/products/docker-desktop',
      },
      {
        name: 'Brave',
        role: 'Main browser, for its privacy and built-in ad blocking.',
        href: 'https://brave.com',
      },
    ],
  },
  {
    id: 'diagrams',
    title: 'Architecture & diagrams',
    eyebrow: '// think like an architect',
    items: [
      {
        name: 'Excalidraw',
        role: 'Hand-drawn system design diagrams and whiteboarding.',
        href: 'https://excalidraw.com',
      },
      {
        name: 'Mermaid',
        role: 'Diagrams as code, versioned next to ADRs and docs.',
        href: 'https://mermaid.js.org',
      },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware',
    eyebrow: '// desk',
    items: [
      { name: 'MacBook Pro M3', role: 'Main machine for work, content and local models.' },
      { name: 'iPad Pro 11"', role: 'Reading, sketching and notes.' },
      { name: 'Garmin Venu 2', role: 'Training and sports tracking.' },
    ],
  },
  {
    id: 'learning',
    title: 'Learning',
    eyebrow: '// keep learning',
    items: [
      {
        name: 'ByteByteGo',
        role: 'System design deep dives and visual explanations.',
        href: 'https://bytebytego.com',
      },
      {
        name: 'GreatFrontEnd',
        role: 'Frontend practice with a helpful community.',
        href: 'https://www.greatfrontend.com',
      },
    ],
  },
]

export const USES_CHANGELOG: readonly UseChange[] = [
  {
    month: '2026-12',
    summary:
      'Added Cursor, Gemini, Ollama and LM Studio. Diagrams moved from FigJam to Excalidraw + Mermaid. Learning moved from O’Reilly and Frontend Masters to ByteByteGo.',
  },
]
