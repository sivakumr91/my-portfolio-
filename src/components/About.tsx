import { motion } from 'framer-motion'
import {
  SiPython,
  SiSupabase,
  SiTensorflow,
  SiReact,
} from 'react-icons/si'
import {
  HiServer,
  HiLightBulb,
  HiArrowTopRightOnSquare,
} from 'react-icons/hi2'
import { assets } from '../config/portfolio'

const skillCards = [
  {
    icon: SiTensorflow,
    title: 'AI & ML',
    description: 'Intelligent systems with TensorFlow, scikit-learn, and deep learning models.',
    iconColor: '#FF6F00',
  },
  {
    icon: SiPython,
    title: 'Python',
    description: 'Core language for AI/ML, backend APIs, automation, and data processing.',
    iconColor: '#3776AB',
  },
  {
    icon: SiReact,
    title: 'React',
    description: 'Modern reactive UIs with React, TypeScript, Tailwind CSS, and Framer Motion.',
    iconColor: '#61DAFB',
  },
  {
    icon: SiSupabase,
    title: 'Supabase',
    description: 'Full-stack backend with PostgreSQL, auth, real-time subscriptions, and storage.',
    iconColor: '#3ECF8E',
  },
  {
    icon: HiServer,
    title: 'Full Stack',
    description: 'End-to-end development with Node.js, Express, cloud deployment, and DevOps.',
    iconColor: '#A855F7',
  },
  {
    icon: HiLightBulb,
    title: 'Problem Solving',
    description: 'Passionate about building AI-powered solutions and intelligent automation systems.',
    iconColor: '#F59E0B',
  },
]

const FadeIn = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
)

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full overflow-x-hidden"
      style={{ paddingTop: '120px', paddingBottom: '120px' }}
    >
      {/* Background subtle glow */}
      <div className="absolute top-1/3 -left-64 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-64 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Section Container */}
      <div className="global-container">
        {/* Card wrapper */}
        <div
          className="relative w-full rounded-[24px] border overflow-hidden"
          style={{
            background: 'rgba(9,14,30,.92)',
            borderColor: 'rgba(130,120,255,.15)',
            boxShadow: '0 0 60px rgba(99,102,241,.08)',
            padding: '48px',
          }}
        >
          {/* Inner grid pattern overlay */}
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

          {/* ===== MAIN GRID ===== */}
          <div
            className="relative z-10 w-full"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 420px) 1fr',
              columnGap: '56px',
              alignItems: 'center',
            }}
          >
            {/* ========== LEFT SIDE - Image ========== */}
            <FadeIn delay={0.1}>
              <div className="relative w-full max-w-full flex justify-start">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative"
                >
                  {/* Purple gradient border glow */}
                  <div
                    className="absolute -inset-[2px] rounded-[28px] opacity-60"
                    style={{
                      background: 'linear-gradient(135deg, rgba(139,92,246,0.4), rgba(99,102,241,0.2), rgba(139,92,246,0.1))',
                      filter: 'blur(6px)',
                    }}
                  />

                  {/* Image wrapper */}
                  <div className="relative rounded-[28px] overflow-hidden bg-gradient-to-br from-indigo-500/15 to-purple-500/15 p-[1.5px]">
                    <div className="rounded-[26px] overflow-hidden bg-[#050816]">
                      <img
                        src={assets.profile}
                        alt="Venkata Siva Kumar Koduru"
                        style={{
                          width: '100%',
                          maxWidth: '420px',
                          aspectRatio: '3/4',
                          objectFit: 'cover',
                          display: 'block',
                          borderRadius: '26px',
                        }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const parent = target.parentElement
                          if (parent) {
                            parent.classList.add('flex', 'items-center', 'justify-center', 'bg-gradient-to-br', 'from-[#111827]', 'to-[#1e293b]')
                            parent.innerHTML = '<div class="text-center p-6"><div class="text-6xl mb-3">👨‍💻</div><div class="text-xl font-bold text-white">Venkata Siva Kumar Koduru</div><div class="text-sm text-[#94A3B8] mt-1">AI & ML Engineer</div></div>'
                          }
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </FadeIn>

            {/* ========== RIGHT SIDE - Content ========== */}
            <div className="w-full max-w-full" style={{ maxWidth: '640px' }}>
              {/* Label */}
              <FadeIn delay={0.15}>
                <span className="inline-block text-xs font-semibold text-[#8B5CF6] tracking-[0.2em] uppercase font-[family-name:var(--font-body)] mb-4">
                  ABOUT ME
                </span>
              </FadeIn>

              {/* Heading - wraps naturally */}
              <FadeIn delay={0.2}>
                <h2 className="font-[family-name:var(--font-heading)] font-extrabold leading-[1.15] tracking-tight text-[2.25rem] sm:text-[2.5rem] lg:text-[2.75rem] text-white mb-5 max-w-full">
                  Building{' '}
                  <span className="bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#60A5FA] bg-clip-text text-transparent">
                    Intelligent
                  </span>{' '}
                  Software
                  <br />
                  with{' '}
                  <span className="bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#60A5FA] bg-clip-text text-transparent">
                    AI
                  </span>
                </h2>
              </FadeIn>

              {/* Description */}
              <FadeIn delay={0.25}>
                <div className="max-w-full">
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-[1.8] font-[family-name:var(--font-body)] mb-4">
                    I am{' '}
                    <span className="text-[#F8FAFC] font-semibold">
                      Venkata Siva Kumar Koduru
                    </span>
                    , a final-year B.Tech student specializing in{' '}
                    <span className="text-[#8B5CF6] font-medium">
                      Artificial Intelligence & Machine Learning
                    </span>
                    .
                  </p>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-[1.8] font-[family-name:var(--font-body)] mb-7">
                    I enjoy building AI-powered web applications, intelligent
                    automation systems, scalable backend services, and modern
                    full-stack software using cutting-edge technologies.
                  </p>
                </div>
              </FadeIn>

              {/* ===== SKILL CARDS ===== */}
              <FadeIn delay={0.3}>
                <div
                  className="w-full max-w-full"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '16px',
                  }}
                >
                  {skillCards.map((card, index) => {
                    const IconComponent = card.icon
                    return (
                      <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-30px' }}
                        transition={{ duration: 0.4, delay: index * 0.04 }}
                        whileHover={{ y: -4 }}
                        className="group cursor-pointer w-full max-w-full"
                      >
                        <div
                          className="relative w-full h-full rounded-[16px] p-[18px] border transition-all duration-300 overflow-hidden"
                          style={{
                            background: 'rgba(255,255,255,.03)',
                            borderColor: 'rgba(255,255,255,.06)',
                          }}
                        >
                          {/* Hover glow */}
                          <div
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[16px] pointer-events-none"
                            style={{ background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.06), transparent 70%)' }}
                          />

                          {/* Icon */}
                          <div className="relative z-10 mb-3">
                            <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                              <IconComponent className="w-5 h-5" style={{ color: card.iconColor }} />
                            </div>
                          </div>

                          {/* Title */}
                          <h3 className="relative z-10 text-sm font-bold text-[#F8FAFC] mb-1 font-[family-name:var(--font-heading)] max-w-full">
                            {card.title}
                          </h3>

                          {/* Description */}
                          <p className="relative z-10 text-xs text-[#94A3B8] leading-relaxed font-[family-name:var(--font-body)] line-clamp-2 max-w-full">
                            {card.description}
                          </p>

                          {/* Arrow */}
                          <div className="relative z-10 mt-2 flex justify-end">
                            <HiArrowTopRightOnSquare className="w-3 h-3 text-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
