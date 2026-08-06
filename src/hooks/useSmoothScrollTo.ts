import { useCallback } from 'react'
import { useSmoothScroll } from '../components/SmoothScroll'

const NAV_OFFSET = 90

/**
 * Hook that returns a callback to smoothly scroll to a target element.
 * Uses Lenis when available, otherwise falls back to native smooth scrolling.
 *
 * Nav-button clicks use a much shorter duration + sharper easing so the page
 * snaps to the section instantly instead of the slow "floaty" wheel-scroll feel.
 */
export function useSmoothScrollTo() {
  const { lenis } = useSmoothScroll()

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, offset = NAV_OFFSET) => {
      if (lenis) {
        lenis.scrollTo(target, {
          offset: -offset,
          duration: 0.65,                         // snappy — arrives in ~650 ms
          easing: (t: number) => 1 - Math.pow(1 - t, 3), // smooth cubic ease-out
          lock: true,                             // prevent user interruption mid-scroll
        })
      } else {
        // Fallback to native smooth scrolling
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'smooth' })
        } else if (typeof target === 'string') {
          const el = document.querySelector(target)
          if (el) {
            const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - offset
            window.scrollTo({ top, behavior: 'smooth' })
          }
        } else {
          const top = target.getBoundingClientRect().top + window.scrollY - offset
          window.scrollTo({ top, behavior: 'smooth' })
        }
      }
    },
    [lenis]
  )

  return scrollTo
}

export default useSmoothScrollTo
