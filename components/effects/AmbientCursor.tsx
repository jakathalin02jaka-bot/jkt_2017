'use client'

import { useEffect } from 'react'

/**
 * Updates --cursor-x / --cursor-y CSS vars on :root so a body-level
 * radial gradient follows the cursor. Pointer-only (skipped on touch).
 * No DOM nodes rendered.
 */
export function AmbientCursor() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return

    let raf = 0
    let pendingX = window.innerWidth / 2
    let pendingY = window.innerHeight / 2

    const onMove = (e: PointerEvent) => {
      pendingX = e.clientX
      pendingY = e.clientY
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const root = document.documentElement
        root.style.setProperty('--cursor-x', `${pendingX}px`)
        root.style.setProperty('--cursor-y', `${pendingY}px`)
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
