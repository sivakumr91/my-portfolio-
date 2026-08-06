import Lenis from 'lenis'
import { useEffect, useMemo, useRef } from 'react'

/**
 * Custom hook that creates a Lenis smooth-scroll instance with premium
 * Apple/Linear/Vercel-style scrolling behavior.
 *
 * Respects `prefers-reduced-motion` — when enabled, Lenis is disabled and
 * native scrolling is used.
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null)
  // Store the raf id so we can cancel it on cleanup
  const rafIdRef = useRef<number | null>(null)

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  useEffect(() => {
    // If the user prefers reduced motion, skip Lenis entirely
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      infinite: false,
      smoothWheel: true,
      syncTouch: true,
      autoRaf: false,
    })

    lenisRef.current = lenis

    // Use requestAnimationFrame for buttery-smooth 60fps scrolling
    const raf = (time: number) => {
      lenis.raf(time)
      rafIdRef.current = requestAnimationFrame(raf)
    }

    rafIdRef.current = requestAnimationFrame(raf)

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current)
      }
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReducedMotion])

  return lenisRef
}

export default useLenis
