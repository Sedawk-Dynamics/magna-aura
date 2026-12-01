'use client'

import { useEffect } from 'react'

/**
 * Pauses the CSS animations of every AnimatedVisual (`.av-root`) while it is off screen,
 * so hidden carousel slides and below-the-fold scenes don't keep the main thread busy.
 * Animations resume as soon as a scene scrolls (or slides) back into view.
 */
export function VisualPauser() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute('data-paused', !e.isIntersecting)
      },
      { rootMargin: '100px' },
    )
    const watched = new WeakSet<Element>()
    const scan = () => {
      document.querySelectorAll('.av-root').forEach((el) => {
        if (watched.has(el)) return
        watched.add(el)
        io.observe(el)
      })
    }

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])

  return null
}
