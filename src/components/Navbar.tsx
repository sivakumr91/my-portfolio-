import { useState, useEffect, useLayoutEffect, useRef, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import {
  HiHome,
  HiUser,
  HiBriefcase,
  HiAcademicCap,
  HiEnvelope,
  HiCodeBracket,
} from 'react-icons/hi2'
import { HiBadgeCheck, HiLightningBolt } from 'react-icons/hi'
import { useActiveSection } from '../hooks/useActiveSection'
import { useSmoothScrollTo } from '../hooks/useSmoothScrollTo'
import { assets } from '../config/portfolio'

const primaryNavLinks = [
  { name: 'Home', href: '#home', icon: HiHome },
  { name: 'About', href: '#about', icon: HiUser },
  { name: 'Skills', href: '#skills', icon: HiLightningBolt },
  { name: 'Projects', href: '#projects', icon: HiCodeBracket },
  { name: 'Experience', href: '#experience', icon: HiBriefcase },
  { name: 'Education', href: '#education', icon: HiAcademicCap },
  { name: 'Certificates', href: '#certifications', icon: HiBadgeCheck },
]

const contactLink = { name: 'Contact', href: '#contact', icon: HiEnvelope }
const allNavLinks = [...primaryNavLinks, contactLink]
const sectionIds = allNavLinks.map((link) => link.href.slice(1))

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useActiveSection(sectionIds)
  const scrollTo = useSmoothScrollTo()

  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const navLinksContainerRef = useRef<HTMLDivElement>(null)

  // ─── Direct DOM refs for the bubble — NO React state for hover position ───────
  // Moving position through state causes 2 render cycles of lag on every hover.
  // Direct style mutation fires in the same microtask as the mouse event.
  const bubbleRef = useRef<HTMLDivElement>(null)
  const isHoveringRef = useRef(false)        // track whether mouse is over nav
  const activeSectionNameRef = useRef<string | null>(null) // mirror for use in callbacks

  // Only count sections inside primaryNavLinks (Contact never moves the bubble)
  const activePrimarySection = primaryNavLinks.find(
    (l) => l.href.slice(1) === activeSection
  )?.name ?? null

  // Keep the ref in sync with state so event handlers always have the latest value
  activeSectionNameRef.current = activePrimarySection

  // ─── Low-level bubble positioner — direct DOM write, zero React overhead ──────
  const moveBubbleTo = useCallback((el: HTMLAnchorElement, animated: boolean) => {
    const bubble = bubbleRef.current
    if (!bubble) return
    const x = el.offsetLeft
    const w = el.offsetWidth
    if (!animated) {
      // Disable transition for the initial snap
      bubble.style.transition = 'none'
      bubble.style.transform = `translateX(${x}px)`
      bubble.style.width = `${w}px`
      bubble.style.opacity = '1'
      // Re-enable transition on next frame so subsequent moves animate
      requestAnimationFrame(() => {
        if (bubbleRef.current) {
          bubbleRef.current.style.transition =
            'transform 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94), width 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.12s ease'
        }
      })
    } else {
      bubble.style.transform = `translateX(${x}px)`
      bubble.style.width = `${w}px`
      bubble.style.opacity = '1'
    }
  }, [])

  const hideBubble = useCallback(() => {
    const bubble = bubbleRef.current
    if (!bubble) return
    bubble.style.opacity = '0'
  }, [])

  // ─── Initial placement: snap bubble to active section before first paint ──────
  const initializedRef = useRef(false)
  useLayoutEffect(() => {
    if (initializedRef.current) return
    const name = activePrimarySection
    if (!name) return
    const el = linkRefs.current[name]
    if (!el) return
    initializedRef.current = true
    moveBubbleTo(el, false) // false = no transition, instant snap
    // Init data-highlighted for CSS color state
    Object.entries(linkRefs.current).forEach(([n, node]) => {
      if (node) node.dataset.highlighted = n === name ? 'true' : 'false'
    })
  }, [activePrimarySection, moveBubbleTo])

  // ─── Active-section change (scroll) — update bubble when not hovering ─────────
  useEffect(() => {
    if (!initializedRef.current) return
    if (isHoveringRef.current) return // hover takes priority; don't override it
    // Sync bubble position
    if (!activePrimarySection) {
      hideBubble()
    } else {
      const el = linkRefs.current[activePrimarySection]
      if (el) moveBubbleTo(el, true)
    }
    // Sync data-highlighted on all links (drives CSS icon/text colors)
    Object.entries(linkRefs.current).forEach(([n, node]) => {
      if (node) node.dataset.highlighted = n === activePrimarySection ? 'true' : 'false'
    })
  }, [activePrimarySection, moveBubbleTo, hideBubble])

  // ─── Keep bubble aligned after window resize ──────────────────────────────────
  useEffect(() => {
    const onResize = () => {
      const name = isHoveringRef.current
        ? null // we'll rely on the hover handler to re-fire naturally
        : activeSectionNameRef.current
      if (!name) return
      const el = linkRefs.current[name]
      if (!el) return
      moveBubbleTo(el, false) // no transition during resize
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [moveBubbleTo])

  // ─── Scroll detection ─────────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollTo(href)
  }

  // ─── Hover handlers — direct DOM mutation, zero React state ──────────────────
  // These run synchronously in the same task as the mouse event.
  const handleLinkMouseEnter = useCallback((name: string) => {
    isHoveringRef.current = true
    const el = linkRefs.current[name]
    if (!el) return
    moveBubbleTo(el, true)
    // Update link text/icon colors via data attribute (CSS handles the rest)
    Object.entries(linkRefs.current).forEach(([n, node]) => {
      if (node) node.dataset.highlighted = n === name ? 'true' : 'false'
    })
  }, [moveBubbleTo])

  const handleLinkMouseLeave = useCallback(() => {
    isHoveringRef.current = false
    // Restore bubble to the active section
    const name = activeSectionNameRef.current
    if (!name) {
      hideBubble()
    } else {
      const el = linkRefs.current[name]
      if (el) moveBubbleTo(el, true)
    }
    // Reset all highlights
    Object.values(linkRefs.current).forEach((node) => {
      if (node) node.dataset.highlighted = 'false'
    })
  }, [moveBubbleTo, hideBubble])

  return (
    <motion.nav
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-auto w-[96%] max-w-[1300px] select-none gpu-accelerated"
    >
      {/* Ambient purple glow */}
      <div
        className="absolute -inset-3 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.28) 0%, transparent 70%)',
          filter: 'blur(28px)',
          opacity: scrolled ? 1 : 0.55,
          transition: 'opacity 0.5s ease',
        }}
      />

      {/* Glass pill */}
      <div
        className="relative w-full flex items-center justify-between rounded-full px-5 md:px-7 pr-5 md:pr-10"
        style={{
          height: '72px',
          backgroundColor: scrolled ? 'rgba(7, 9, 20, 0.94)' : 'rgba(10, 12, 28, 0.72)',
          backdropFilter: 'blur(36px)',
          WebkitBackdropFilter: 'blur(36px)',
          border: `1px solid ${scrolled ? 'rgba(139,92,246,0.38)' : 'rgba(139,92,246,0.18)'}`,
          boxShadow: scrolled
            ? '0 20px 56px rgba(0,0,0,0.65), 0 0 32px rgba(139,92,246,0.2), inset 0 1px 0 rgba(255,255,255,0.13)'
            : '0 8px 32px rgba(0,0,0,0.4), 0 0 16px rgba(139,92,246,0.1), inset 0 1px 0 rgba(255,255,255,0.08)',
          transition: 'background-color 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
        }}
      >
        {/* Gloss top-edge shine */}
        <div
          className="absolute top-0 left-[8%] right-[8%] h-px rounded-full pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22) 50%, transparent)',
          }}
        />

        {/* ===== LEFT: LOGO ===== */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3 shrink-0 group"
        >
          <div className="relative shrink-0">
            <div
              className="absolute -inset-[2px] rounded-full pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #6366F1, #60A5FA)',
                filter: 'blur(3px)',
              }}
            />
            <div
              className="relative w-[44px] h-[44px] md:w-[48px] md:h-[48px] rounded-full overflow-hidden border border-purple-500/40 p-[2px]"
              style={{ backgroundColor: '#090c1e' }}
            >
              <img
                src={assets.logo}
                alt="Siva Kumar"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          <div className="flex flex-col leading-tight">
            <span
              className="font-bold text-white group-hover:text-purple-300 transition-colors duration-300"
              style={{
                fontSize: '16px',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '-0.01em',
              }}
            >
              Siva Kumar
            </span>
            <span className="flex items-center gap-1.5 text-[#94A3B8]" style={{ fontSize: '12px' }}>
              <span className="relative flex h-[7px] w-[7px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-[7px] w-[7px] bg-violet-400" />
              </span>
              AI Engineer
            </span>
          </div>
        </a>

        {/* ===== CENTER: NAV LINKS — bubble via direct DOM, not React state ===== */}
        <div ref={navLinksContainerRef} className="hidden lg:flex items-center relative" style={{ height: '48px' }}>
          {/*
            Bubble: starts invisible (opacity:0), positioned at left:0.
            The initial useLayoutEffect snaps it into place before the first paint.
            After that, moveBubbleTo() writes transform/width/opacity directly —
            bypassing React entirely for zero-lag hover response.
          */}
          <div
            ref={bubbleRef}
            className="absolute top-0 bottom-0 left-0 rounded-full pointer-events-none"
            style={{
              opacity: 0,
              width: 0,
              transform: 'translateX(0px)',
              // No transition initially — set by moveBubbleTo() after first snap
              background: 'linear-gradient(135deg, rgba(139,92,246,0.9) 0%, rgba(99,102,241,0.9) 100%)',
              boxShadow: '0 4px 20px rgba(139,92,246,0.55), 0 0 12px rgba(139,92,246,0.35)',
              willChange: 'transform, width, opacity',
            }}
          />

          {primaryNavLinks.map((link) => {
            const isActive = activePrimarySection === link.name
            const Icon = link.icon

            return (
              <a
                key={link.name}
                href={link.href}
                ref={(el) => { linkRefs.current[link.name] = el }}
                data-highlighted={isActive ? 'true' : 'false'}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => handleLinkMouseEnter(link.name)}
                onMouseLeave={handleLinkMouseLeave}
                className="nav-link relative z-10 flex items-center gap-2 rounded-full whitespace-nowrap"
                style={{ padding: '10px 16px', cursor: 'pointer' }}
              >
                <Icon
                  className="nav-link-icon shrink-0"
                  style={{
                    width: '15px',
                    height: '15px',
                    transition: 'color 0.15s, filter 0.15s',
                  }}
                />
                <span
                  className="nav-link-text font-semibold"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'var(--font-body)',
                    transition: 'color 0.15s',
                  }}
                >
                  {link.name}
                </span>
              </a>
            )
          })}
        </div>

        {/* ===== RIGHT: CONTACT CTA ===== */}
        <div className="hidden lg:flex items-center shrink-0 mr-8">
          <a
            href={contactLink.href}
            onClick={(e) => handleNavClick(e, contactLink.href)}
            className="relative group flex items-center gap-2 overflow-hidden rounded-full font-semibold text-white"
            style={{
              padding: '10px 22px',
              fontSize: '14px',
              background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)',
              boxShadow: '0 4px 18px rgba(139,92,246,0.42)',
              transition: 'transform 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.22s ease',
              willChange: 'transform',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateX(-5px) scale(1.04)'
              e.currentTarget.style.boxShadow = '0 6px 26px rgba(139,92,246,0.65)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateX(0) scale(1)'
              e.currentTarget.style.boxShadow = '0 4px 18px rgba(139,92,246,0.42)'
            }}
          >
            <span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full"
              style={{ transition: 'transform 0.7s ease-in-out' }}
            />
            <HiEnvelope className="relative z-10 shrink-0" style={{ width: '16px', height: '16px' }} />
            <span className="relative z-10">Contact</span>
          </a>
        </div>

        {/* ===== MOBILE HAMBURGER ===== */}
        <div className="lg:hidden shrink-0">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-center rounded-full border transition-all duration-200 cursor-pointer"
            style={{
              width: '42px',
              height: '42px',
              backgroundColor: 'rgba(255,255,255,0.07)',
              borderColor: 'rgba(255,255,255,0.14)',
              color: '#fff',
            }}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <HiX style={{ width: '20px', height: '20px' }} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <HiMenu style={{ width: '20px', height: '20px' }} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* ===== MOBILE DROPDOWN ===== */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-full left-0 right-0 mt-3 p-4 rounded-3xl lg:hidden overflow-hidden"
              style={{
                backgroundColor: 'rgba(7,9,20,0.96)',
                backdropFilter: 'blur(36px)',
                WebkitBackdropFilter: 'blur(36px)',
                border: '1px solid rgba(139,92,246,0.22)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.55), 0 0 24px rgba(139,92,246,0.14)',
              }}
            >
              <div className="grid grid-cols-2 gap-2">
                {allNavLinks.map((link) => {
                  const isActive = activeSection === link.href.slice(1)
                  const Icon = link.icon
                  const isContact = link.name === 'Contact'
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => {
                        setIsOpen(false)
                        handleNavClick(e, link.href)
                      }}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-2xl font-semibold transition-all duration-200"
                      style={{
                        fontSize: '14px',
                        gridColumn: isContact ? 'span 2' : undefined,
                        justifyContent: isContact ? 'center' : undefined,
                        marginTop: isContact ? '4px' : undefined,
                        background: isContact
                          ? 'linear-gradient(135deg, #8B5CF6, #6366F1)'
                          : isActive
                          ? 'linear-gradient(135deg, rgba(139,92,246,0.28), rgba(99,102,241,0.2))'
                          : 'rgba(255,255,255,0.04)',
                        color: isContact || isActive ? '#fff' : '#CBD5E1',
                        border: isActive && !isContact
                          ? '1px solid rgba(139,92,246,0.32)'
                          : '1px solid transparent',
                        boxShadow: isContact ? '0 4px 16px rgba(139,92,246,0.38)' : undefined,
                      }}
                    >
                      <Icon style={{ width: '16px', height: '16px', flexShrink: 0 }} />
                      <span>{link.name}</span>
                    </a>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default memo(Navbar)
