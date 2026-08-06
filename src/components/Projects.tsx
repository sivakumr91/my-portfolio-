import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  HiOutlineExternalLink,
  HiOutlineArrowRight,
  HiOutlineShoppingCart,
  HiOutlineAcademicCap,
  HiOutlineLocationMarker,
  HiOutlineSparkles,
  HiArrowRight,
} from 'react-icons/hi'
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiTensorflow,
  SiMongodb,
  SiFastapi,
  SiFirebase,
  SiFigma,
  SiOpencv,
  SiHtml5,
  SiCss,
  SiJavascript,
} from 'react-icons/si'
import { FiGithub } from 'react-icons/fi'

/* ============================================================
   Project Data
   ============================================================ */

interface Project {
  id: string
  number: string
  title: string
  tagline: string
  description: string
  accent: string
  accentSoft: string
  accentGlow: string
  gradient: string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  tech: { name: string; icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; color: string }[]
  github: string
  demo: string
}

const GITHUB_PROFILE_URL = 'https://github.com/sivakumr91'

const projects: Project[] = [
  {
    id: 'ai-recruitment',
    number: '01',
    title: 'AI Powered Smart Recruitment',
    tagline: 'AI PLATFORM',
    description:
      'An intelligent hiring platform using machine learning to parse resumes, score candidates with ATS logic, and generate interview questions.',
    accent: '#8B5CF6',
    accentSoft: 'rgba(139, 92, 246, 0.12)',
    accentGlow: 'rgba(139, 92, 246, 0.3)',
    gradient: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)',
    icon: SiTensorflow,
    tech: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
    ],
    github: 'https://github.com/sivakumr91/AI-Powered-Smart-Recruitment',
    demo: 'https://github.com/sivakumr91/AI-Powered-Smart-Recruitment',
  },
  {
    id: 'food-ordering',
    number: '02',
    title: 'Online Food Ordering System',
    tagline: 'FULL STACK',
    description:
      'A seamless food delivery platform with real-time order tracking, restaurant discovery, and a scalable cart and checkout experience.',
    accent: '#FB923C',
    accentSoft: 'rgba(251, 146, 60, 0.12)',
    accentGlow: 'rgba(251, 146, 60, 0.3)',
    gradient: 'linear-gradient(135deg, #FB923C 0%, #F97316 100%)',
    icon: SiNodedotjs,
    tech: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express', icon: SiExpress, color: '#E2E8F0' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
    github: 'https://github.com/sivakumr91/Online-Food-Ordering-System',
    demo: 'https://github.com/sivakumr91/Online-Food-Ordering-System',
  },
  {
    id: 'ecommerce',
    number: '03',
    title: 'E-Commerce Platform',
    tagline: 'E-COMMERCE',
    description:
      'A high-performance online store with product catalogs, secure payments, order management, and an intuitive admin dashboard.',
    accent: '#3B82F6',
    accentSoft: 'rgba(59, 130, 246, 0.12)',
    accentGlow: 'rgba(59, 130, 246, 0.3)',
    gradient: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    icon: HiOutlineShoppingCart,
    tech: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
    github: 'https://github.com/sivakumr91/E-Commerce-Platform',
    demo: 'https://github.com/sivakumr91/E-Commerce-Platform',
  },
  {
    id: 'attendance',
    number: '04',
    title: 'Smart Attendance System',
    tagline: 'COMPUTER VISION',
    description:
      'Facial-recognition based attendance tracking using OpenCV and deep learning, with automated reports and classroom analytics.',
    accent: '#06B6D4',
    accentSoft: 'rgba(6, 182, 212, 0.12)',
    accentGlow: 'rgba(6, 182, 212, 0.3)',
    gradient: 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)',
    icon: SiOpencv,
    tech: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'OpenCV', icon: SiOpencv, color: '#5C3EE8' },
      { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
    ],
    github: 'https://github.com/sivakumr91/Smart-Attendance-System',
    demo: 'https://github.com/sivakumr91/Smart-Attendance-System',
  },
  {
    id: 'student-management',
    number: '05',
    title: 'Student Management System',
    tagline: 'EDTECH',
    description:
      'A complete student information system for managing records, grades, and attendance with a clean, collaborative Firebase backend.',
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.12)',
    accentGlow: 'rgba(16, 185, 129, 0.3)',
    gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    icon: HiOutlineAcademicCap,
    tech: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    ],
    github: 'https://github.com/sivakumr91/Student-Management-System',
    demo: 'https://github.com/sivakumr91/Student-Management-System',
  },
  {
    id: 'travel-planner',
    number: '06',
    title: 'Smart Travel Planner',
    tagline: 'WEB APP',
    description:
      'An interactive travel companion helping users discover destinations, plan itineraries, and visualize routes with a vibrant interface.',
    accent: '#EC4899',
    accentSoft: 'rgba(236, 72, 153, 0.12)',
    accentGlow: 'rgba(236, 72, 153, 0.3)',
    gradient: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
    icon: HiOutlineLocationMarker,
    tech: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    ],
    github: 'https://github.com/sivakumr91/Smart-Travel-Planner',
    demo: 'https://github.com/sivakumr91/Smart-Travel-Planner',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

/* ============================================================
   ProjectCard Component
   ============================================================ */
const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [hovered, setHovered] = useState(false)
  const Icon = project.icon

  return (
    <motion.article
      key={project.id}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={cardVariants}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col w-full rounded-2xl overflow-hidden cursor-default select-none"
      style={{
        background: 'rgba(10, 14, 28, 0.92)',
        border: hovered ? `1px solid ${project.accent}80` : '1px solid rgba(255,255,255,0.07)',
        boxShadow: hovered
          ? `0 20px 56px ${project.accentGlow}, 0 0 0 1px ${project.accent}18`
          : '0 4px 20px rgba(0,0,0,0.45)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0px)',
        transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, border-color 0.3s ease',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Accent radial backlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
          background: `radial-gradient(ellipse 60% 45% at 0% 0%, ${project.accentSoft} 0%, transparent 70%)`,
        }}
      />

      {/* Top-edge shine */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          opacity: hovered ? 1 : 0.25,
          transition: 'opacity 0.4s ease',
          background: `linear-gradient(90deg, transparent 0%, ${project.accent}70 50%, transparent 100%)`,
        }}
      />

      {/* ── HEADER: Icon  +  Number / Badge ── */}
      <div className="relative z-10 px-5 pt-5 pb-4 flex items-start justify-between gap-3">
        {/* Icon block */}
        <div
          className="flex items-center justify-center shrink-0 rounded-xl"
          style={{
            width: 46,
            height: 46,
            background: project.gradient,
            boxShadow: `0 6px 18px ${project.accentGlow}`,
          }}
        >
          <Icon style={{ color: '#fff', fontSize: 21 }} />
        </div>

        {/* Number + badge */}
        <div className="flex flex-col items-end gap-1.5 pt-0.5">
          <span
            className="font-mono font-bold"
            style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em' }}
          >
            {project.number}
          </span>
          <span
            className="px-2.5 py-0.5 rounded-full font-extrabold uppercase tracking-widest"
            style={{
              fontSize: '8.5px',
              letterSpacing: '1.5px',
              background: project.accentSoft,
              color: project.accent,
              border: `1px solid ${project.accent}44`,
            }}
          >
            {project.tagline}
          </span>
        </div>
      </div>

      {/* ── BODY: Title + Description ── */}
      <div className="relative z-10 px-5 pb-4 flex flex-col">
        <h3
          className="font-extrabold text-white leading-snug tracking-tight mb-2"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}
        >
          {project.title}
        </h3>
        <p
          className="line-clamp-3"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            lineHeight: 1.72,
            color: 'rgba(148,163,184,0.82)',
          }}
        >
          {project.description}
        </p>
      </div>

      {/* ── TECH STACK ── */}
      <div className="relative z-10 px-5 pb-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => {
          const TechIcon = t.icon
          return (
            <span
              key={t.name}
              className="inline-flex items-center gap-1.5 rounded-full font-semibold"
              style={{
                fontSize: '11px',
                height: 25,
                paddingLeft: 9,
                paddingRight: 9,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#CBD5E1',
              }}
            >
              <TechIcon style={{ color: t.color, fontSize: 11 }} />
              {t.name}
            </span>
          )
        })}
      </div>

      {/* ── DIVIDER ── */}
      <div
        className="mx-5"
        style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }}
      />

      {/* ── FOOTER: Actions ── */}
      <div className="relative z-10 px-5 py-3.5 flex items-center gap-2.5">
        {/* GitHub text link */}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold transition-colors duration-200"
          style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.38)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.38)')}
        >
          <FiGithub style={{ fontSize: 13 }} />
          Source
        </a>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Live Demo pill */}
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl font-bold transition-all duration-200 hover:scale-[1.04] hover:brightness-110"
          style={{
            fontSize: '11.5px',
            height: 34,
            paddingLeft: 13,
            paddingRight: 13,
            background: project.gradient,
            color: '#fff',
            boxShadow: `0 4px 14px ${project.accentGlow}`,
          }}
        >
          <HiOutlineExternalLink style={{ fontSize: 12.5 }} />
          Live Demo
        </a>

        {/* Arrow icon button */}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl transition-all duration-200"
          style={{
            width: 34,
            height: 34,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.09)',
            color: 'rgba(255,255,255,0.45)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = project.accentSoft
            e.currentTarget.style.borderColor = `${project.accent}50`
            e.currentTarget.style.color = project.accent
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
            e.currentTarget.style.color = 'rgba(255,255,255,0.45)'
          }}
        >
          <HiArrowRight style={{ fontSize: 13.5 }} />
        </a>
      </div>
    </motion.article>
  )
}

/* ============================================================
   Projects Section
   ============================================================ */
const Projects = () => {
  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden"
      style={{
        paddingTop: '110px',
        paddingBottom: '140px',
        background: 'linear-gradient(180deg, #050811 0%, #080D1C 100%)',
      }}
    >
      {/* Background Glows */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 1000,
          height: 650,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.1), transparent 70%)',
          filter: 'blur(120px)',
        }}
      />
      <div
        className="absolute bottom-10 right-10 pointer-events-none"
        style={{
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      <div className="global-container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ===== Section Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center text-center w-full mx-auto"
          style={{ marginBottom: '60px' }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#A78BFA]/60" />
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
              style={{
                background: 'rgba(124, 58, 237, 0.1)',
                border: '1px solid rgba(167, 139, 250, 0.3)',
                boxShadow: '0 0 20px rgba(124, 58, 237, 0.18)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <HiOutlineSparkles className="w-3.5 h-3.5 text-[#C4B5FD]" />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#C4B5FD',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                }}
              >
                FEATURED PROJECTS
              </span>
            </div>
            <div className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#A78BFA]/60" />
          </div>

          <h2
            className="font-extrabold text-white tracking-tight text-center"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
              lineHeight: 1.15,
              marginBottom: '16px',
            }}
          >
            Projects{' '}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#60A5FA] to-[#38BDF8] bg-clip-text text-transparent inline-block">
              I've Built
            </span>
          </h2>

          <p
            className="text-[#94A3B8] font-medium max-w-xl text-center leading-relaxed"
            style={{ fontSize: 'clamp(0.9rem, 1.15vw, 1.05rem)' }}
          >
            A curated selection of products I've designed and engineered — from AI-powered hiring platforms to full-stack e-commerce experiences.
          </p>
        </motion.div>

        {/* ===== Cards Grid ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* ===== View All CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center w-full"
          style={{ marginTop: '72px' }}
        >
          <a
            href={`${GITHUB_PROFILE_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 sm:px-14 sm:py-5 rounded-full text-base sm:text-lg font-black text-white transition-all duration-300 hover:scale-105 cursor-pointer select-none"
            style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
              border: '1.5px solid rgba(255, 255, 255, 0.22)',
              boxShadow: '0 16px 48px rgba(124, 58, 237, 0.5), 0 0 28px rgba(59, 130, 246, 0.35)',
            }}
          >
            <HiOutlineSparkles className="w-5 h-5 text-white" />
            <span className="leading-none tracking-wider">View All Projects</span>
            <HiOutlineArrowRight className="w-5 h-5 text-white shrink-0 transition-transform duration-200 group-hover:translate-x-1.5" />
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects
