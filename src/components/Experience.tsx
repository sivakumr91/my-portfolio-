import { motion } from 'framer-motion'
import { HiCalendar } from 'react-icons/hi'
import { HiBriefcase } from 'react-icons/hi2'

const experiences = [
  {
    title: 'AI/ML Intern',
    company: 'Tech Company',
    period: 'Jan 2024 - Present',
    description: [
      'Developed machine learning models using TensorFlow & Scikit-Learn',
      'Built FastAPI REST APIs',
      'Dockerized AI applications',
      'Collaborated with AI engineering team',
    ],
    type: 'Internship',
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'Startup Inc.',
    period: 'Jun 2023 - Dec 2023',
    description: [
      'Built responsive React applications',
      'Developed Express.js backend APIs',
      'Integrated PostgreSQL & MongoDB',
      'Optimized application performance',
    ],
    type: 'Internship',
  },
  {
    title: 'Machine Learning Research Assistant',
    company: 'University Lab',
    period: 'Jan 2023 - May 2023',
    description: [
      'Conducted Computer Vision research',
      'Processed datasets using Pandas & NumPy',
      'Published technical documentation',
      'Presented research findings',
    ],
    type: 'Research',
  },
]

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden"
style={{
        paddingTop: '120px',
        paddingBottom: '120px',
        background: 'linear-gradient(180deg, #070B1A 0%, #0A1022 50%, #0B1125 100%)',
      }}
    >
      {/* Subtle purple radial glows */}
      <div className="absolute top-0 -left-48 w-[600px] h-[600px] bg-purple-500/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -right-48 w-[600px] h-[600px] bg-indigo-500/[0.04] rounded-full blur-[140px] pointer-events-none" />

      {/* Tiny floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-white/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.05 + Math.random() * 0.08,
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
          {/* Label with divider lines */}
          <div className="flex items-center justify-center gap-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#8B5CF6]/60" />
            <span
              className="text-[18px] font-semibold text-[#8B5CF6] uppercase tracking-[0.5em]"
              style={{
                fontFamily: 'Poppins, sans-serif',
                textShadow: '0 0 30px rgba(139,92,246,0.4)',
              }}
            >
              Experience
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#8B5CF6]/60" />
          </div>

          {/* Main Heading */}
          <h2
            className="font-[family-name:var(--font-heading)] font-extrabold leading-[1.1] tracking-tight text-white mt-[20px]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', marginBottom: '16px' }}
          >
            Work{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#5B8CFF] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className="text-[#64748B] leading-[1.7] mx-auto text-center"
            style={{ maxWidth: '560px', marginLeft: 'auto', marginRight: 'auto', marginBottom: '64px', fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}
          >
            My professional journey and the impact I've made in different roles.
          </p>
        </motion.div>

{/* ===== Experience Timeline ===== */}
        <div className="flex justify-center w-full">
          <div className="relative w-full" style={{ maxWidth: '1150px' }}>
          {/* Timeline vertical line */}
          <div
            className="absolute top-0 bottom-0 rounded-full"
            style={{
              left: '60px',
              width: '4px',
              background: 'linear-gradient(180deg, rgba(139,92,246,0.6), rgba(91,140,255,0.6))',
              boxShadow: '0 0 15px rgba(139,92,246,0.2)',
            }}
          />

          <div className="flex flex-col" style={{ gap: '34px' }}>
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group w-full"
              >
                <div
                  className="relative w-full h-full rounded-[30px] overflow-hidden flex items-center transition-all duration-400 group-hover:-translate-y-[10px]"
                  style={{
                    background: 'rgba(14,20,38,0.88)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(139,92,246,0.15)',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
                    padding: '28px 32px',
                  }}
                >
                  {/* Hover glow overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[30px]"
                    style={{ background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.06), transparent 60%)' }}
                  />

                  {/* Hover border glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[30px]"
                    style={{
                      border: '1px solid rgba(139,92,246,0.4)',
                      boxShadow: '0 0 60px rgba(139,92,246,0.25)',
                    }}
                  />

                  {/* ===== LEFT COLUMN: Icon + Timeline ===== */}
                  <div className="relative z-10 shrink-0 flex flex-col items-center" style={{ width: '120px' }}>
                    {/* Timeline dot on the line */}
                    <div
                      className="absolute w-[16px] h-[16px] rounded-full z-20"
                      style={{
                        top: '50%',
                        left: '-40px',
                        marginTop: '-8px',
                        background: 'rgba(139,92,246,0.8)',
                        boxShadow: '0 0 20px rgba(139,92,246,0.4)',
                      }}
                    />

                    {/* Circular icon */}
                    <div
                      className="w-[80px] h-[80px] rounded-full flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300"
                      style={{
                        background: 'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(91,140,255,0.15))',
                        boxShadow: '0 0 30px rgba(139,92,246,0.15)',
                      }}
                    >
                      <div
                        className="w-[68px] h-[68px] rounded-full flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(135deg, #8B5CF6, #6366F1)',
                          boxShadow: '0 0 20px rgba(139,92,246,0.3)',
                        }}
                      >
                        <HiBriefcase className="w-7 h-7 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* ===== CENTER COLUMN: Details ===== */}
                  <div className="relative z-10 flex-1 min-w-0 px-[32px] flex flex-col justify-center">
                    {/* Role Title */}
                     <h3
                       className="font-[family-name:var(--font-heading)] font-bold text-white leading-tight"
                       style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', marginBottom: '6px' }}
                     >
                       {exp.title}
                     </h3>

                    {/* Company */}
                     <p
                       className="font-semibold"
                       style={{
                         fontSize: '14px',
                         color: '#8B5CF6',
                         marginBottom: '12px',
                         fontFamily: 'Inter, sans-serif',
                       }}
                     >
                       {exp.company}
                     </p>

                    {/* Bullet Points */}
                     <ul className="flex flex-col" style={{ gap: '6px' }}>
                       {exp.description.map((item, i) => (
                         <li
                           key={i}
                           className="flex items-start gap-2"
                           style={{ fontSize: '13px', color: '#94A3B8', fontFamily: 'Inter, sans-serif' }}
                         >
                           <span
                             className="w-[5px] h-[5px] rounded-full mt-[7px] shrink-0"
                             style={{ background: '#8B5CF6' }}
                           />
                           {item}
                         </li>
                       ))}
                     </ul>
                  </div>

                  {/* ===== RIGHT COLUMN: Date + Type ===== */}
                  <div className="relative z-10 shrink-0 flex flex-col items-center justify-center gap-[12px]" style={{ minWidth: '220px' }}>
                    {/* Date Badge */}
                     <div
                       className="flex items-center gap-2 rounded-full whitespace-nowrap"
                       style={{
                         padding: '8px 16px',
                         background: 'rgba(139,92,246,0.08)',
                         border: '1px solid rgba(139,92,246,0.2)',
                         fontSize: '12.5px',
                         color: '#94A3B8',
                         fontFamily: 'Inter, sans-serif',
                         fontWeight: 500,
                       }}
                     >
                       <HiCalendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
                       <span>{exp.period}</span>
                     </div>

                    {/* Role Badge */}
                     <div
                       className="rounded-full whitespace-nowrap text-center font-semibold"
                       style={{
                         padding: '6px 18px',
                         fontSize: '11px',
                         background: 'rgba(139,92,246,0.08)',
                         border: '1px solid rgba(139,92,246,0.18)',
                         color: '#A78BFA',
                         fontFamily: 'Inter, sans-serif',
                         textTransform: 'uppercase',
                         letterSpacing: '0.05em',
                       }}
                     >
                       {exp.type}
                     </div>
                  </div>
                </div>
              </motion.div>
))}
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

export default Experience

