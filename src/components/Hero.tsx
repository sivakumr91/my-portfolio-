import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { HiDownload } from 'react-icons/hi'
import {
  HiArrowTopRightOnSquare,
} from 'react-icons/hi2'
import { assets } from '../config/portfolio'
import { useSmoothScrollTo } from '../hooks/useSmoothScrollTo'

/* ─── Typewriter Hook ──────────────────────────────────────────── */
function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed)
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    } else {
      setDeleting(false)
      setWordIdx(i => (i + 1) % words.length)
    }

    setDisplay(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return display
}


/* ─── Main Component ───────────────────────────────────────────── */
const Hero = () => {
  const scrollTo = useSmoothScrollTo()
  const sectionRef = useRef<HTMLElement>(null)

  const roles = ['AI & ML Engineer', 'Full Stack Developer', 'Python Developer', 'React Developer']
  const role = useTypewriter(roles, 75, 2000)

  const stats = [
    { value: '10+', label: 'Projects', accent: '#A78BFA' },
    { value: '2+',  label: 'Internships', accent: '#60A5FA' },
    { value: '11+', label: 'Certificates', accent: '#34D399' },
    { value: '2+',  label: 'Yrs Exp', accent: '#FB923C' },
  ]



  // Parallax mouse effect on glow
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      mouseX.set((e.clientX / innerWidth - 0.5) * 60)
      mouseY.set((e.clientY / innerHeight - 0.5) * 60)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [mouseX, mouseY])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollTo(href)
  }

  /* ── stagger children ── */
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  }
  const item: Variants = {
    hidden: { opacity: 0, y: 28 },
    show:  { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '88px', paddingBottom: '60px' }}
    >

      {/* ── Background ── */}
      <div className="absolute inset-0 bg-grid-faint opacity-60" />

      {/* Parallax ambient glows */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: '-20%', left: '-10%',
          width: 900, height: 900,
          background: 'radial-gradient(circle, rgba(139,92,246,0.16) 0%, transparent 65%)',
          filter: 'blur(100px)',
          x: springX,
          y: springY,
        }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: '-15%', right: '-10%',
          width: 750, height: 750,
          background: 'radial-gradient(circle, rgba(59,130,246,0.13) 0%, transparent 65%)',
          filter: 'blur(100px)',
          x: springX,
          y: springY,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: '40%', left: '50%', transform: 'translate(-50%,-50%)',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(52,211,153,0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Decorative dot grid top-right */}
      <div
        className="absolute top-24 right-8 pointer-events-none opacity-20"
        style={{
          width: 180, height: 180,
          backgroundImage: 'radial-gradient(circle, #8B5CF6 1.2px, transparent 1.2px)',
          backgroundSize: '18px 18px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)',
        }}
      />
      <div
        className="absolute bottom-28 left-4 pointer-events-none opacity-15"
        style={{
          width: 140, height: 140,
          backgroundImage: 'radial-gradient(circle, #60A5FA 1.2px, transparent 1.2px)',
          backgroundSize: '18px 18px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)',
        }}
      />

      {/* ── Main Layout ── */}
      <div className="global-container relative z-10 w-full py-10 lg:py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 xl:gap-20">

          {/* ══════════════════════════════════════
              LEFT – Identity, CTAs, Stats
          ══════════════════════════════════════ */}
          <motion.div
            className="w-full lg:w-[58%] flex flex-col items-start"
            variants={container}
            initial="hidden"
            animate="show"
          >

            {/* Availability badge */}
            <motion.div variants={item} className="mb-9">
              <div
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full"
                style={{
                  border: '1px solid rgba(16,185,129,0.35)',
                  background: 'rgba(16,185,129,0.07)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 0 24px rgba(16,185,129,0.12)',
                }}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span style={{ color: '#34D399', fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                  Available for Opportunities
                </span>
              </div>
            </motion.div>

            {/* Greeting */}
            <motion.p
              variants={item}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.78rem, 1.1vw, 0.92rem)',
                fontWeight: 700,
                color: '#7C3AED',
                textTransform: 'uppercase',
                letterSpacing: '0.22em',
                marginBottom: '14px',
              }}
            >
              Hi there, I&apos;m
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={item}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                color: '#fff',
                marginBottom: '22px',
              }}
            >
              Venkata Siva Kumar{' '}
              <br />
              <span className="bg-gradient-to-r from-[#A78BFA] via-[#60A5FA] to-[#38BDF8] bg-clip-text text-transparent inline-block">
                Koduru
              </span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              variants={item}
              className="flex items-center gap-4 mb-9"
              style={{ minHeight: 52 }}
            >
              <div
                style={{
                  width: 4, height: 40, borderRadius: 2,
                  background: 'linear-gradient(180deg,#A78BFA,#60A5FA)',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(1.35rem, 2.2vw, 2rem)',
                  fontWeight: 600,
                  color: '#CBD5E1',
                  letterSpacing: '0.01em',
                  minWidth: 300,
                }}
              >
                {role}
                <span
                  style={{
                    display: 'inline-block',
                    width: 2.5,
                    height: '1em',
                    background: '#A78BFA',
                    marginLeft: 4,
                    verticalAlign: 'middle',
                    animation: 'blink 1s step-end infinite',
                  }}
                />
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={item}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.05rem, 1.5vw, 1.375rem)',
                color: '#7E8DA3',
                lineHeight: 1.8,
                marginBottom: '44px',
                maxWidth: '660px',
              }}
            >
              Building intelligent AI applications and scalable full-stack systems.
              Passionate about{' '}
              <span style={{ color: '#D8B4FE', fontWeight: 700, textShadow: '0 0 14px rgba(216,180,254,0.35)' }}>machine learning</span>,{' '}
              <span style={{ color: '#93C5FD', fontWeight: 700, textShadow: '0 0 14px rgba(147,197,253,0.35)' }}>cloud architecture</span>, and
              crafting{' '}
              <span style={{ color: '#6EE7B7', fontWeight: 700, textShadow: '0 0 14px rgba(110,231,183,0.35)' }}>pixel-perfect interfaces</span>{' '}
              that make an impact.
            </motion.p>

            {/* Stats strip */}
            <motion.div
              variants={item}
              className="flex items-stretch gap-0 w-full"
              style={{
                maxWidth: 580,
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 20,
                overflow: 'hidden',
                marginBottom: '28px',
              }}
            >
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center justify-center flex-1"
                  style={{
                    padding: '18px 12px',
                    borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(1.5rem, 2.4vw, 2.4rem)',
                      fontWeight: 900,
                      color: s.accent,
                      lineHeight: 1,
                      textShadow: `0 0 32px ${s.accent}66`,
                    }}
                  >
                    {s.value}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'clamp(10px, 0.85vw, 12px)',
                      fontWeight: 700,
                      color: '#475569',
                      textTransform: 'uppercase',
                      letterSpacing: '0.14em',
                      marginTop: 8,
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTA Row */}
            <motion.div variants={item} className="flex flex-wrap items-center" style={{ gap: '20px' }}>
              {/* Primary */}
              <a
                href="#contact"
                id="hero-contact-btn"
                onClick={(e) => handleNav(e, '#contact')}
                className="group relative inline-flex items-center gap-3 font-bold text-white rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.04] active:scale-[0.97]"
                style={{
                  height: 60, padding: '0 34px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.95rem, 1.2vw, 1.05rem)',
                  background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 50%, #3B82F6 100%)',
                  boxShadow: '0 6px 40px rgba(139,92,246,0.55), inset 0 1px 0 rgba(255,255,255,0.18)',
                }}
              >
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #6366F1 50%, #2563EB 100%)' }}
                />
                <HiArrowTopRightOnSquare className="w-5 h-5 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                <span className="relative z-10">Get In Touch</span>
              </a>

              {/* Resume */}
              <a
                href={assets.resume}
                id="hero-resume-btn"
                download
                className="group inline-flex items-center gap-3 font-semibold rounded-xl transition-all duration-300 hover:scale-[1.04] active:scale-[0.97] hover:shadow-[0_0_28px_rgba(139,92,246,0.35)]"
                style={{
                  height: 60, padding: '0 30px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.95rem, 1.2vw, 1.05rem)',
                  color: '#C4B5FD',
                  background: 'rgba(139,92,246,0.08)',
                  border: '1.5px solid rgba(139,92,246,0.4)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <HiDownload className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                Download CV
              </a>

              {/* View Work */}
              <a
                href="#projects"
                id="hero-projects-btn"
                onClick={(e) => handleNav(e, '#projects')}
                className="inline-flex items-center gap-2.5 font-medium rounded-xl transition-all duration-300 hover:text-white hover:scale-[1.04] hover:border-white/20"
                style={{
                  height: 60, padding: '0 28px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.95rem, 1.2vw, 1.05rem)',
                  color: '#64748B',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1.5px solid rgba(255,255,255,0.08)',
                }}
              >
                View Work
                <svg width="15" height="15" viewBox="0 0 14 14" fill="none" style={{ transform: 'rotate(-45deg)' }}>
                  <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>


          </motion.div>

          {/* ══════════════════════════════════════
              RIGHT – Photo + orbit + info card
          ══════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[46%] flex justify-center lg:justify-end"
          >
            <div className="relative flex flex-col items-center" style={{ width: '100%', maxWidth: 440 }}>

              {/* ── Orbit + Photo ── */}
              <div className="relative flex items-center justify-center" style={{ width: 380, height: 380 }}>


                {/* Photo */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10"
                >
                  {/* Outer glow */}
                  <div
                    className="absolute pointer-events-none"
                    style={{
                      inset: '-20px', borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 70%)',
                      filter: 'blur(26px)',
                    }}
                  />

                  {/* Spinning gradient border */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    className="absolute pointer-events-none"
                    style={{
                      inset: -3, borderRadius: '50%',
                      background: 'conic-gradient(from 0deg, #8B5CF6, #60A5FA, #34D399, #8B5CF6)',
                      zIndex: -1,
                    }}
                  />
                  <div
                    className="absolute pointer-events-none"
                    style={{
                      inset: -1, borderRadius: '50%',
                      background: 'var(--bg-primary)',
                      zIndex: -1,
                    }}
                  />

                  {/* Photo circle */}
                  <div
                    className="overflow-hidden"
                    style={{
                      width: 320, height: 320,
                      borderRadius: '50%',
                      border: '2.5px solid rgba(255,255,255,0.1)',
                      background: 'linear-gradient(135deg,#0a0f1e,#111827)',
                      boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 60px rgba(139,92,246,0.18)',
                      position: 'relative', zIndex: 2,
                    }}
                  >
                    <img
                      src={assets.profile}
                      alt="Venkata Siva Kumar Koduru"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const t = e.target as HTMLImageElement
                        t.style.display = 'none'
                        const p = t.parentElement
                        if (p) {
                          p.style.display = 'flex'
                          p.style.alignItems = 'center'
                          p.style.justifyContent = 'center'
                          p.innerHTML = '<div style="text-align:center"><div style="font-size:3rem">👨‍💻</div><div style="font-size:0.75rem;font-weight:700;color:#fff;margin-top:6px">Siva Kumar</div></div>'
                        }
                      }}
                    />
                  </div>
                </motion.div>

                {/* Floating badge – Open to Work */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute flex items-center gap-2 rounded-full z-20"
                  style={{
                    top: '10%', right: '0%',
                    padding: '7px 14px',
                    background: 'rgba(7,14,30,0.95)',
                    border: '1px solid rgba(16,185,129,0.45)',
                    boxShadow: '0 8px 28px rgba(0,0,0,0.55), 0 0 16px rgba(16,185,129,0.15)',
                    backdropFilter: 'blur(18px)',
                  }}
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '10.5px', fontWeight: 800, color: '#34D399', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Open to Work
                  </span>
                </motion.div>


              </div>

              {/* ── Info Card ── */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="w-full mt-6"
                style={{
                  background: 'rgba(7,11,24,0.96)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 20,
                  overflow: 'hidden',
                  boxShadow: '0 24px 64px rgba(0,0,0,0.75), 0 0 0 1px rgba(139,92,246,0.1)',
                  backdropFilter: 'blur(24px)',
                }}
              >
                {/* Card header */}
                <div
                  className="flex items-center justify-between px-5"
                  style={{ height: 40, borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.015)' }}
                >
                  <div className="flex items-center gap-1.5">
                    <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#FF5F56' }} />
                    <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#FFBD2E' }} />
                    <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#27C93F' }} />
                    <span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#475569', marginLeft: 12, fontWeight: 500 }}>portfolio.py</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#8B5CF6' }} />
                    <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#334155' }}>Python 3.11</span>
                  </div>
                </div>

                {/* Code body */}
                <div className="flex" style={{ padding: '14px 0' }}>
                  {/* Line numbers */}
                  <div
                    className="flex flex-col text-right select-none"
                    style={{ minWidth: 36, padding: '0 10px 0 14px', borderRight: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
                      <span key={n} style={{ fontFamily: 'monospace', fontSize: '11.5px', color: '#1E293B', lineHeight: '1.85' }}>{n}</span>
                    ))}
                  </div>

                  {/* Syntax */}
                  <div style={{ padding: '0 18px', fontFamily: "'Fira Code','JetBrains Mono',monospace", fontSize: '12px', lineHeight: '1.85', overflowX: 'auto' }}>
                    <div><span style={{ color: '#C084FC' }}>from</span><span style={{ color: '#93C5FD' }}> portfolio </span><span style={{ color: '#C084FC' }}>import</span><span style={{ color: '#FCD34D' }}> Engineer</span></div>
                    <div>&nbsp;</div>
                    <div><span style={{ color: '#6EE7B7' }}>me</span><span style={{ color: '#94A3B8' }}> = </span><span style={{ color: '#FCD34D' }}>Engineer</span><span style={{ color: '#94A3B8' }}>(</span></div>
                    <div><span style={{ color: '#93C5FD' }}>{'  '}name</span><span style={{ color: '#94A3B8' }}>=</span><span style={{ color: '#86EFAC' }}>"Siva Kumar Koduru"</span><span style={{ color: '#94A3B8' }}>,</span></div>
                    <div><span style={{ color: '#93C5FD' }}>{'  '}role</span><span style={{ color: '#94A3B8' }}>=</span><span style={{ color: '#86EFAC' }}>"AI &amp; ML Engineer"</span><span style={{ color: '#94A3B8' }}>,</span></div>
                    <div><span style={{ color: '#93C5FD' }}>{'  '}stack</span><span style={{ color: '#94A3B8' }}>=[</span><span style={{ color: '#86EFAC' }}>"Python"</span><span style={{ color: '#94A3B8' }}>, </span><span style={{ color: '#86EFAC' }}>"React"</span><span style={{ color: '#94A3B8' }}>, </span><span style={{ color: '#86EFAC' }}>"TF"</span><span style={{ color: '#94A3B8' }}>],</span></div>
                    <div><span style={{ color: '#93C5FD' }}>{'  '}status</span><span style={{ color: '#94A3B8' }}>=</span><span style={{ color: '#86EFAC' }}>"available ✓"</span></div>
                    <div><span style={{ color: '#94A3B8' }}>)</span></div>
                    <div>&nbsp;</div>
                    <div><span style={{ color: '#6EE7B7' }}>me</span><span style={{ color: '#94A3B8' }}>.</span><span style={{ color: '#FCD34D' }}>build</span><span style={{ color: '#94A3B8' }}>(</span><span style={{ color: '#86EFAC' }}>"future"</span><span style={{ color: '#94A3B8' }}>)</span></div>
                  </div>
                </div>

                {/* Status bar */}
                <div
                  className="flex items-center justify-between px-5"
                  style={{ height: 28, borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)' }}
                >
                  <span style={{ fontFamily: 'monospace', fontSize: '10px', color: '#1E293B' }}>UTF-8 · LF · Python</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span style={{ fontFamily: 'monospace', fontSize: '10px', color: '#34D399', fontWeight: 600 }}>status: available</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo('#about')}
        id="hero-scroll-indicator"
      >
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '9px', fontWeight: 700, color: '#1E293B', textTransform: 'uppercase', letterSpacing: '0.22em' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 22, height: 36, borderRadius: 11,
            border: '1.5px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'flex-start',
            justifyContent: 'center', padding: 5,
          }}
        >
          <div style={{ width: 4, height: 10, borderRadius: 2, background: 'linear-gradient(180deg,#8B5CF6,#60A5FA)' }} />
        </motion.div>
      </motion.div>

    </section>
  )
}

export default Hero
