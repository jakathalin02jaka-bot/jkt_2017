'use client'

import { useEffect } from 'react'

/**
 * Single IntersectionObserver that adds .in-view to all .reveal / .stagger
 * elements as they enter the viewport. Runs once globally — much cheaper
 * than per-component observers.
 */
export function RevealInit() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = document.querySelectorAll('.reveal, .stagger')

    if (reduce) {
      targets.forEach((el) => el.classList.add('in-view'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    targets.forEach((el) => io.observe(el))

    // Also observe nodes added after mount (e.g. step transitions)
    const mo = new MutationObserver(() => {
      document.querySelectorAll('.reveal:not(.in-view), .stagger:not(.in-view)').forEach((el) => {
        io.observe(el)
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return null
}
