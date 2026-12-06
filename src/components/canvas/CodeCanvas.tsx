'use client'

import { useEffect, useRef, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

/** Must match `--ct-grid` in globals.css. */
const GRID_PX = 24

/**
 * - `editor`: crosshair cursor + "Ln, Col" readout (Featured Work).
 * - `ambient`: soft ember glow over the lit dots, normal cursor (Hero).
 */
export type CodeCanvasVariant = 'editor' | 'ambient'

type CodeCanvasProps = {
  children: ReactNode
  variant?: CodeCanvasVariant
  className?: string
  /** Accessible label for the section landmark. */
  'aria-labelledby'?: string
  'aria-label'?: string
}

/**
 * Dotted "code canvas" background (same grid as the shorts). On fine pointers
 * the dots light up in `signal` around the cursor and an editor-style
 * "Ln, Col" readout follows it. Pointer moves only write CSS variables inside
 * a rAF, so React never re-renders on mousemove. Disabled for
 * prefers-reduced-motion and coarse (touch) pointers.
 */
export function CodeCanvas({
  children,
  variant = 'editor',
  className,
  ...rest
}: CodeCanvasProps) {
  const rootRef = useRef<HTMLElement>(null)
  const readoutRef = useRef<HTMLSpanElement>(null)
  const gridOffsetRef = useRef({ x: 0, y: 0 })

  // Anchor the dot grid to the document origin instead of each section, so
  // stacked canvases (Hero + Featured Work) read as one continuous surface
  // with no seam. Recomputed whenever the page layout changes size.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const align = () => {
      const rect = root.getBoundingClientRect()
      const mod = (n: number) => ((n % GRID_PX) + GRID_PX) % GRID_PX
      const gx = mod(rect.left + window.scrollX)
      const gy = mod(rect.top + window.scrollY)
      gridOffsetRef.current = { x: gx, y: gy }
      root.style.setProperty('--gx', `${gx}px`)
      root.style.setProperty('--gy', `${gy}px`)
    }

    align()
    const observer = new ResizeObserver(align)
    observer.observe(document.body)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(pointer: fine)')
    if (reducedMotion.matches || !finePointer.matches) return

    let frame = 0
    let x = 0
    let y = 0

    const paint = () => {
      frame = 0
      root.style.setProperty('--cx', `${x}px`)
      root.style.setProperty('--cy', `${y}px`)
      const readout = readoutRef.current
      if (readout) {
        const { x: gx, y: gy } = gridOffsetRef.current
        const ln = Math.floor((y + gy) / GRID_PX) + 1
        const col = Math.floor((x + gx) / GRID_PX) + 1
        readout.textContent = `Ln ${ln}, Col ${col}`
      }
    }

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      x = event.clientX - rect.left
      y = event.clientY - rect.top
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onEnter = () => {
      root.dataset.active = 'true'
    }
    const onLeave = () => {
      delete root.dataset.active
    }

    root.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section
      ref={rootRef}
      className={cn('ct-canvas', `ct-canvas--${variant}`, className)}
      {...rest}
    >
      {variant === 'ambient' && <span className="ct-canvas-glow" aria-hidden="true" />}
      <span className="ct-canvas-spot" aria-hidden="true" />
      {variant === 'editor' && (
        <span ref={readoutRef} className="ct-canvas-readout" aria-hidden="true" />
      )}
      {children}
    </section>
  )
}
