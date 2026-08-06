import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiOutlineBadgeCheck,
  HiOutlineExternalLink,
  HiX,
  HiChevronLeft,
  HiChevronRight,
  HiBadgeCheck,
  HiShieldCheck,
  HiBookOpen,
  HiStar,
} from 'react-icons/hi'
import { assets } from '../config/portfolio'

const Certifications = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [center, setCenter] = useState(0)
  const [carouselWidth, setCarouselWidth] = useState(1200)
  const carouselRef = useRef<HTMLDivElement>(null)

  const certificates = assets.certificateImages
  const total = certificates.length

  // Measure container width responsively so the U-curve always fits without overlap.
  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const measure = () => setCarouselWidth(el.clientWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Lightbox controls
  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  // Carousel controls — center shifts which card sits atop the U-curve.
  const goNext = useCallback(() => setCenter((p) => (p + 1) % total), [total])
  const goPrev = useCallback(() => setCenter((p) => (p - 1 + total) % total), [total])

  // Gentle auto-advance
  useEffect(() => {
    const interval = setInterval(() => goNext(), 5000)
    return () => clearInterval(interval)
  }, [goNext])

  // Lightbox keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (selectedIndex === null) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % total : prev))
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev !== null ? (prev - 1 + total) % total : prev))
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [selectedIndex, total])

  // Wrapped signed distance from center
  const getOffset = (index: number) => {
    let diff = index - center
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  // --- Geometry (drives the U-shape, guarantees no overlap) ---
  const usableHalf = Math.max(90, carouselWidth / 2 - 72)
  const featuredW = Math.min(420, Math.max(260, carouselWidth * 0.32))
  const featuredH = featuredW * (540 / 420)
  const side1W = Math.min(240, Math.max(150, carouselWidth * 0.16))
  const side1H = side1W * 1.286
  const side2W = Math.min(190, Math.max(118, carouselWidth * 0.13))
  const side2H = side2W * 1.286

  const d1x = usableHalf * 0.6
  const d2x = usableHalf * 0.94
  const featuredY = -featuredH * 0.13
  const d1y = featuredH * 0.26
  const d2y = featuredH * 0.6

  const topOverflow = Math.abs(featuredY) + featuredH / 2
  const bottomOverflow = d2y + side2H / 2
  const containerHeight = Math.ceil(topOverflow + bottomOverflow + 72)
  const centerY = containerHeight / 2
  const centerPx = carouselWidth / 2

  // U-rail path (symmetric arch through the bottom edges of each card slot)
  const xs = [centerPx - d2x, centerPx - d1x, centerPx, centerPx + d1x, centerPx + d2x]
  const ys = [
    centerY + d2y + side2H / 2,
    centerY + d1y + side1H / 2,
    centerY + featuredY + featuredH / 2,
    centerY + d1y + side1H / 2,
    centerY + d2y + side2H / 2,
  ]
  const D = xs[4] - xs[0]
  const pathD = `
    M ${xs[0]} ${ys[0]}
    C ${xs[0] + D * 0.22} ${ys[0]},
      ${xs[2] - D * 0.22} ${ys[2] + 46},
      ${xs[2]} ${ys[2]}
    C ${xs[2] + D * 0.22} ${ys[2] + 46},
      ${xs[4] - D * 0.22} ${ys[4]},
      ${xs[4]} ${ys[4]}
  `

  const stats = [
    { icon: HiBadgeCheck, value: `${total}`, label: 'Certificates' },
    { icon: HiShieldCheck, value: `${total}`, label: 'Verified' },
    { icon: HiBookOpen, value: '5+', label: 'Technologies' },
    { icon: HiStar, value: '100%', label: 'Authentic' },
  ]

  return (
    <section
      id="certifications"
      className="relative w-full overflow-hidden"
      style={{
        paddingTop: '120px',
        paddingBottom: '120px',
        background: 'linear-gradient(180deg, #060914 0%, #0B1024 100%)',
      }}
    >
      {/* Soft radial purple glows in corners */}
      <div className="absolute top-0 -left-48 w-[600px] h-[600px] bg-purple-500/[0.05] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -right-48 w-[600px] h-[600px] bg-indigo-500/[0.05] rounded-full blur-[140px] pointer-events-none" />

      {/* Tiny floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(16)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-white/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.04 + Math.random() * 0.07,
            }}
          />
        ))}
      </div>

      <div className="global-container relative z-10">
        {/* ===== Section Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Label with glowing divider lines */}
          <div className="flex items-center justify-center gap-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#8B5CF6]/60" />
            <span
              className="text-[18px] font-semibold text-[#8B5CF6] uppercase tracking-[0.5em]"
              style={{
                fontFamily: 'Inter, sans-serif',
                textShadow: '0 0 30px rgba(139,92,246,0.5)',
              }}
            >
              Certifications
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#8B5CF6]/60" />
          </div>

          {/* Main Heading */}
          <h2
            className="font-[family-name:var(--font-heading)] font-extrabold leading-[1.1] tracking-tight text-white mt-[20px]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', marginBottom: '16px' }}
          >
            Professional{' '}
            <span className="bg-gradient-to-r from-[#7C5CFF] via-[#A855F7] to-[#4F8BFF] bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className="text-[#64748B] leading-[1.7] mx-auto text-center"
            style={{
              maxWidth: '560px',
              marginLeft: 'auto',
              marginRight: 'auto',
              marginBottom: '64px',
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
            }}
          >
            A curated gallery of credentials — every certificate fully visible, never cropped.
          </p>
        </motion.div>

        {/* ===== U-Shaped Curved Gallery ===== */}
        <div className="relative mx-auto w-full" style={{ maxWidth: '1500px' }}>
          {/* Glowing U path */}
          <div
            ref={carouselRef}
            className="relative w-full pointer-events-none"
            style={{ height: `${containerHeight}px` }}
          >
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox={`0 0 ${carouselWidth} ${containerHeight}`}
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Under-glow */}
              <path
                d={pathD}
                stroke="url(#certPathGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.18"
                style={{ filter: 'blur(6px)' }}
              />
              {/* Main dashed neon rail */}
              <path
                d={pathD}
                stroke="url(#certPathGradient)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="5 9"
                opacity="0.5"
                style={{ filter: 'drop-shadow(0 0 8px rgba(139,92,246,0.6))' }}
              />
              <defs>
                <linearGradient id="certPathGradient" x1="0" y1="0" x2={carouselWidth} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(124,92,255,0.45)" />
                  <stop offset="50%" stopColor="rgba(168,85,247,0.85)" />
                  <stop offset="100%" stopColor="rgba(79,139,255,0.45)" />
                </linearGradient>
              </defs>
            </svg>

            {/* Certificates along the U */}
            {certificates.map((cert, index) => {
              const d = getOffset(index)
              if (Math.abs(d) > 2) return null
              const abs = Math.abs(d)

              // Per-slot metrics
              const W = abs === 0 ? featuredW : abs === 1 ? side1W : side2W
              const H = abs === 0 ? featuredH : abs === 1 ? side1H : side2H
              const pad = abs === 0 ? 32 : abs === 1 ? 14 : 12
              const imgPad = abs === 0 ? 24 : abs === 1 ? 14 : 10
              const titleSize = abs === 0 ? 22 : abs === 1 ? 13 : 12
              const vSize = abs === 0 ? 15 : abs === 1 ? 11 : 10
              const iconSize = abs === 0 ? 18 : abs === 1 ? 13 : 12
              const offX = abs === 0 ? 0 : d > 0 ? (abs === 1 ? d1x : d2x) : abs === 1 ? -d1x : -d2x
              const offY = abs === 0 ? featuredY : abs === 1 ? d1y : d2y
              const rotateY = abs === 0 ? 0 : d > 0 ? abs * 6 : -abs * 6
              const opacity = abs === 0 ? 1 : abs === 1 ? 0.95 : 0.8
              const z = abs === 0 ? 30 : abs === 1 ? 20 : 10
              const radius = abs === 0 ? 28 : 18
              const borderAlpha = abs === 0 ? 0.28 : 0.14
              const frameRadius = abs === 0 ? 16 : 12

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ x: offX, y: offY, rotateY, opacity }}
                  transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                  className="absolute cursor-pointer group pointer-events-auto"
                  style={{
                    left: '50%',
                    top: '50%',
                    width: `${W}px`,
                    height: `${H}px`,
                    marginLeft: `-${W / 2}px`,
                    marginTop: `-${H / 2}px`,
                    zIndex: z,
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                  }}
                  onClick={(e) => {
                    e.stopPropagation()
                    openLightbox(index)
                  }}
                >
                  <div
                    className="relative w-full h-full overflow-hidden flex flex-col items-center transition-all duration-300 group-hover:-translate-y-[6px]"
                    style={{
                      borderRadius: `${radius}px`,
                      background: 'rgba(18,24,45,0.82)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      border: `1px solid rgba(139,92,246,${borderAlpha})`,
                      boxShadow:
                        abs === 0
                          ? '0 0 60px rgba(139,92,246,0.22), 0 16px 48px rgba(0,0,0,0.35)'
                          : '0 8px 24px rgba(0,0,0,0.28)',
                      padding: `${pad}px`,
                    }}
                  >
                    {/* Hover border glow for featured */}
                    {abs === 0 && (
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{
                          borderRadius: `${radius}px`,
                          border: '1px solid rgba(139,92,246,0.45)',
                          boxShadow: '0 0 60px rgba(139,92,246,0.3)',
                        }}
                      />
                    )}

                    {/* ===== Certificate Image Frame (object-contain, no crop) ===== */}
                    <div
                      className="w-full flex-1 min-h-0 flex items-center justify-center"
                      style={{
                        background: 'rgba(5,8,22,0.9)',
                        borderRadius: `${frameRadius}px`,
                        border: '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      <div
                        className="w-full h-full flex items-center justify-center"
                        style={{ padding: `${imgPad}px` }}
                      >
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="w-full h-full object-contain object-center"
                        />
                      </div>
                    </div>

                    {/* ===== Title ===== */}
                    <h3
                      className="font-[family-name:var(--font-heading)] font-semibold text-white text-center w-full leading-tight"
                      style={{
                        fontSize: `${titleSize}px`,
                        marginTop: '20px',
                        padding: '0 4px',
                        whiteSpace: abs === 0 ? 'normal' : 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: abs === 0 ? '-webkit-box' : 'block',
                        WebkitLineClamp: abs === 0 ? 2 : undefined,
                        WebkitBoxOrient: abs === 0 ? 'vertical' : undefined,
                      }}
                    >
                      {cert.title}
                    </h3>

                    {/* ===== Verified Badge ===== */}
                    <div
                      className="flex items-center justify-center gap-[6px] shrink-0"
                      style={{ marginTop: '12px', marginBottom: '2px' }}
                    >
                      <HiOutlineBadgeCheck
                        className="text-emerald-400"
                        style={{ fontSize: `${iconSize}px` }}
                      />
                      <span
                        className="text-emerald-400/90 font-medium"
                        style={{ fontSize: `${vSize}px` }}
                      >
                        Verified
                      </span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Left Navigation */}
          <button
            onClick={goPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] rounded-full flex items-center justify-center border border-[#8B5CF6]/35 text-[#8B5CF6] hover:bg-purple-500/10 hover:border-[#8B5CF6]/70 hover:text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-300 z-40 bg-[#0B1024]/40 backdrop-blur-md"
            aria-label="Previous certificates"
          >
            <HiChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Right Navigation */}
          <button
            onClick={goNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] rounded-full flex items-center justify-center border border-[#8B5CF6]/35 text-[#8B5CF6] hover:bg-purple-500/10 hover:border-[#8B5CF6]/70 hover:text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-300 z-40 bg-[#0B1024]/40 backdrop-blur-md"
            aria-label="Next certificates"
          >
            <HiChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Bottom Pagination Dots */}
          <div className="flex items-center justify-center gap-2.5 mt-12">
            {certificates.map((_, index) => (
              <button
                key={index}
                onClick={() => setCenter(index)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: center === index ? '28px' : '8px',
                  height: '8px',
                  background:
                    center === index
                      ? 'linear-gradient(90deg, #8B5CF6, #A855F7)'
                      : 'rgba(255,255,255,0.15)',
                  boxShadow: center === index ? '0 0 12px rgba(139,92,246,0.5)' : 'none',
                }}
                aria-label={`Go to certificate ${index + 1}`}
              />
            ))}
          </div>

          {/* Bottom Statistics Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12"
          >
            <div
              className="grid grid-cols-2 md:grid-cols-4 rounded-[22px]"
              style={{
                height: '90px',
                background: 'rgba(18,24,45,0.6)',
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                border: '1px solid rgba(130,110,255,0.15)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
              }}
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="relative flex items-center justify-center gap-4 px-4"
                  >
                    {index < stats.length - 1 && (
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-10 bg-gradient-to-b from-transparent via-white/[0.08] to-transparent hidden md:block" />
                    )}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.2)' }}
                    >
                      <Icon className="w-5 h-5 text-[#8B5CF6]" />
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-heading)] font-extrabold text-white text-[22px] leading-none">
                        {stat.value}
                      </div>
                      <div className="text-[#A8B0C5] text-[12px] mt-1 font-medium">{stat.label}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal (Ultra High Definition Full Screen Viewer) */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/95 backdrop-blur-2xl p-4 sm:p-8 select-none"
            onClick={closeLightbox}
          >
            {/* Top Modal Control Bar */}
            <div
              className="absolute top-4 sm:top-6 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between z-20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-purple-500/20 border border-purple-500/40 text-purple-300">
                  {selectedIndex + 1} / {total}
                </span>
                <h3 className="text-white font-bold text-base sm:text-lg font-[family-name:var(--font-heading)] hidden sm:block">
                  {certificates[selectedIndex].title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                {/* Open full image in new tab */}
                <a
                  href={certificates[selectedIndex].image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-bold hover:bg-white/20 transition-all duration-200"
                  title="Open HD Image in New Tab"
                >
                  <HiOutlineExternalLink className="w-4 h-4" />
                  <span className="hidden sm:inline">Open Full Size</span>
                </a>

                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200 cursor-pointer"
                  aria-label="Close Fullscreen View"
                >
                  <HiX className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Left Navigation Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((prev) => (prev !== null ? (prev - 1 + total) % total : prev))
              }}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-purple-600 hover:border-purple-400 hover:scale-110 transition-all duration-200 z-20 shadow-2xl cursor-pointer"
              aria-label="Previous Certificate"
            >
              <HiChevronLeft className="w-7 h-7" />
            </button>

            {/* Right Navigation Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((prev) => (prev !== null ? (prev + 1) % total : prev))
              }}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-purple-600 hover:border-purple-400 hover:scale-110 transition-all duration-200 z-20 shadow-2xl cursor-pointer"
              aria-label="Next Certificate"
            >
              <HiChevronRight className="w-7 h-7" />
            </button>

            {/* Main Full-Screen Certificate Image Display (Tight Image Hugging Frame) */}
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-auto max-w-[90vw] max-h-[84vh] inline-flex flex-col items-center justify-center p-3 rounded-[22px] border border-white/20 bg-[#0B1024]/95 shadow-2xl shadow-purple-500/30 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={certificates[selectedIndex].image}
                alt={certificates[selectedIndex].title}
                className="max-h-[74vh] max-w-full w-auto h-auto object-contain rounded-xl shadow-lg border border-white/10"
              />
              <div className="w-full text-center pt-3 pb-1 px-4">
                <h4 className="text-white font-extrabold text-base sm:text-xl font-[family-name:var(--font-heading)] tracking-tight">
                  {certificates[selectedIndex].title}
                </h4>
                <p className="text-emerald-400 text-xs font-semibold flex items-center justify-center gap-1.5 mt-1">
                  <HiOutlineBadgeCheck className="w-4 h-4" />
                  Verified Credential
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Certifications
