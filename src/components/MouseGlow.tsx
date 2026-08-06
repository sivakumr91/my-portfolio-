import { useEffect, useRef } from 'react'

/**
 * Zero-lag mouse glow — tracks the cursor via direct DOM style mutation.
 * No React state → no re-render → no frame lag between mouse and glow.
 * Uses CSS custom properties so the radial-gradient updates in the same
 * microtask as the mousemove event.
 */
const MouseGlow = () => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onMove = (e: MouseEvent) => {
      // Direct style write — zero React overhead, syncs with cursor perfectly
      el.style.background = `radial-gradient(800px at ${e.clientX}px ${e.clientY}px, rgba(139, 92, 246, 0.045), transparent 70%)`
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div
      ref={ref}
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: 'radial-gradient(800px at 50% 50%, rgba(139, 92, 246, 0.045), transparent 70%)',
      }}
    />
  )
}

export default MouseGlow
