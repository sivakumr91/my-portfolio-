import { useState, useEffect, useRef } from 'react'

/**
 * A ScrollSpy hook that uses IntersectionObserver to detect which section
 * is currently visible in the viewport. Returns the id of the active section.
 *
 * @param sectionIds - Array of section element IDs to observe
 * @param options - IntersectionObserver configuration (rootMargin, threshold)
 * @returns The id of the currently active section
 */
export function useActiveSection(
  sectionIds: string[],
  options: IntersectionObserverInit = {
    // Tighter margins: fires when section is within the upper 10%–65% of viewport
    // giving a crisper, more in-sync feeling with scroll position
    rootMargin: '-10% 0px -35% 0px',
    threshold: 0,
  }
): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '')
  const activeSectionRef = useRef<string>(sectionIds[0] || '')
  const observerRef = useRef<IntersectionObserver | null>(null)
  const entriesRef = useRef<Map<string, IntersectionObserverEntry>>(new Map())

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect()
    }

    entriesRef.current = new Map()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entriesRef.current.set(entry.target.id, entry)
        })

        let bestId = activeSectionRef.current
        let bestRatio = -1

        entriesRef.current.forEach((entry, id) => {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio
            bestId = id
          }
        })

        if (bestId && bestId !== activeSectionRef.current) {
          activeSectionRef.current = bestId
          setActiveSection(bestId)
        }
      },
      options
    )

    // Observe all sections
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el && observerRef.current) {
        observerRef.current.observe(el)
      }
    })

    // Fallback: when no section is intersecting, pick the one whose top
    // is closest to just below the navbar (~80px from viewport top)
    const scrollHandler = () => {
      const hasIntersecting = Array.from(entriesRef.current.values()).some(
        (entry) => entry.isIntersecting
      )
      if (!hasIntersecting) {
        const navBottom = 90 // approximate navbar height + offset
        let closestId = sectionIds[0]
        let closestDist = Infinity

        sectionIds.forEach((id) => {
          const el = document.getElementById(id)
          if (el) {
            const rect = el.getBoundingClientRect()
            // Only consider sections that are above the middle of the viewport
            if (rect.top < window.innerHeight * 0.6) {
              const dist = Math.abs(rect.top - navBottom)
              if (dist < closestDist) {
                closestDist = dist
                closestId = id
              }
            }
          }
        })

        if (closestId !== activeSectionRef.current) {
          activeSectionRef.current = closestId
          setActiveSection(closestId)
        }
      }
    }

    window.addEventListener('scroll', scrollHandler, { passive: true })

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
      window.removeEventListener('scroll', scrollHandler)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(',')])

  return activeSection
}

