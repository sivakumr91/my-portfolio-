import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'

interface SmoothScrollContextValue {
  lenis: Lenis | null
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
})

export const useSmoothScroll = () => useContext(SmoothScrollContext)

interface SmoothScrollProps {
  children: ReactNode
}

/**
 * Provider that initializes a Lenis smooth-scroll instance and exposes it
 * via context so navigation links and buttons can call `lenis.scrollTo()`.
 *
 * Respects `prefers-reduced-motion` — when enabled, Lenis is not created and
 * native anchor scrolling is used.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const rafIdRef = useRef<number | null>(null)
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    // Respect reduced motion: use native scrolling
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.2,
      // Smooth cubic ease-out: snappy start, soft deceleration
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      lerp: 0.1,            // higher = more responsive, less floaty
      wheelMultiplier: 1.0, // 1:1 ratio feels natural and responsive
      touchMultiplier: 1.6,
      infinite: false,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.075, // silkier trailing on touch
      autoRaf: false,
      overscroll: false,
    })

    lenisRef.current = lenis
    setLenis(lenis)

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
      setLenis(null)
    }
  }, [])

  return (
    <SmoothScrollContext.Provider value={{ lenis }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export default SmoothScroll
