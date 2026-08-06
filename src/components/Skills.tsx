import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SiPython, SiJavascript, SiTypescript, SiCplusplus,
  SiReact, SiNextdotjs, SiRedux, SiVite, SiNodedotjs, SiExpress, SiFastapi, SiDjango, SiFlask,
  SiMongodb, SiPostgresql, SiFirebase, SiSupabase,
  SiTensorflow, SiOpencv, SiScikitlearn, SiNumpy, SiPandas,
  SiDocker, SiGit, SiGithub, SiLinux,
  SiFigma, SiNpm, SiOpenjdk, SiHtml5,
} from 'react-icons/si'
import { TbSql, TbBrandAws } from 'react-icons/tb'
import { HiCodeBracket, HiServer, HiCloud, HiCpuChip, HiWrenchScrewdriver } from 'react-icons/hi2'
import { HiDatabase, HiViewGrid } from 'react-icons/hi'
import { VscCode } from 'react-icons/vsc'

interface Skill {
  name: string
  category: string
  categoryLabel: string
  icon: React.ElementType
  iconColor: string
  proficiency: number // 0 - 100
  bgGlow?: string
}

const ALL_SKILLS: Skill[] = [
  // Programming Languages
  { name: 'Python', category: 'programming', categoryLabel: 'PROGRAMMING LANGUAGES', icon: SiPython, iconColor: '#3776AB', proficiency: 90, bgGlow: 'rgba(55,118,171,0.25)' },
  { name: 'JavaScript', category: 'programming', categoryLabel: 'PROGRAMMING LANGUAGES', icon: SiJavascript, iconColor: '#F7DF1E', proficiency: 80, bgGlow: 'rgba(247,223,30,0.25)' },
  { name: 'TypeScript', category: 'programming', categoryLabel: 'PROGRAMMING LANGUAGES', icon: SiTypescript, iconColor: '#3178C6', proficiency: 75, bgGlow: 'rgba(49,120,198,0.25)' },
  { name: 'Java', category: 'programming', categoryLabel: 'PROGRAMMING LANGUAGES', icon: SiOpenjdk, iconColor: '#E76F00', proficiency: 65, bgGlow: 'rgba(231,111,0,0.25)' },
  { name: 'HTML5 / CSS3', category: 'programming', categoryLabel: 'PROGRAMMING LANGUAGES', icon: SiHtml5, iconColor: '#E34F26', proficiency: 85, bgGlow: 'rgba(227,79,38,0.25)' },
  { name: 'C++', category: 'programming', categoryLabel: 'PROGRAMMING LANGUAGES', icon: SiCplusplus, iconColor: '#00599C', proficiency: 60, bgGlow: 'rgba(0,89,156,0.25)' },
  { name: 'SQL', category: 'programming', categoryLabel: 'PROGRAMMING LANGUAGES', icon: TbSql, iconColor: '#E38C00', proficiency: 80, bgGlow: 'rgba(227,140,0,0.25)' },

  // Frameworks & Libraries
  { name: 'React', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiReact, iconColor: '#61DAFB', proficiency: 85, bgGlow: 'rgba(97,218,251,0.25)' },
  { name: 'Next.js', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiNextdotjs, iconColor: '#FFFFFF', proficiency: 80, bgGlow: 'rgba(255,255,255,0.2)' },
  { name: 'Redux', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiRedux, iconColor: '#764ABC', proficiency: 75, bgGlow: 'rgba(118,74,188,0.25)' },
  { name: 'Vite', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiVite, iconColor: '#646CFF', proficiency: 85, bgGlow: 'rgba(100,108,255,0.25)' },
  { name: 'Node.js', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiNodedotjs, iconColor: '#339933', proficiency: 75, bgGlow: 'rgba(51,153,51,0.25)' },
  { name: 'Express', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiExpress, iconColor: '#E2E8F0', proficiency: 75, bgGlow: 'rgba(226,232,240,0.2)' },
  { name: 'FastAPI', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiFastapi, iconColor: '#009688', proficiency: 80, bgGlow: 'rgba(0,150,136,0.25)' },
  { name: 'Django', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiDjango, iconColor: '#44B78B', proficiency: 70, bgGlow: 'rgba(68,183,139,0.25)' },
  { name: 'Flask', category: 'frameworks', categoryLabel: 'FRAMEWORKS & LIBRARIES', icon: SiFlask, iconColor: '#FFFFFF', proficiency: 75, bgGlow: 'rgba(255,255,255,0.2)' },

  // Databases
  { name: 'MongoDB', category: 'databases', categoryLabel: 'DATABASES & STORAGE', icon: SiMongodb, iconColor: '#47A248', proficiency: 75, bgGlow: 'rgba(71,162,72,0.25)' },
  { name: 'PostgreSQL', category: 'databases', categoryLabel: 'DATABASES & STORAGE', icon: SiPostgresql, iconColor: '#4169E1', proficiency: 80, bgGlow: 'rgba(65,105,225,0.25)' },
  { name: 'Firebase', category: 'databases', categoryLabel: 'DATABASES & STORAGE', icon: SiFirebase, iconColor: '#FFCA28', proficiency: 75, bgGlow: 'rgba(255,202,40,0.25)' },
  { name: 'Supabase', category: 'databases', categoryLabel: 'DATABASES & STORAGE', icon: SiSupabase, iconColor: '#3ECF8E', proficiency: 70, bgGlow: 'rgba(62,207,142,0.25)' },

  // AI & ML
  { name: 'TensorFlow', category: 'ai', categoryLabel: 'AI & MACHINE LEARNING', icon: SiTensorflow, iconColor: '#FF6F00', proficiency: 80, bgGlow: 'rgba(255,111,0,0.25)' },
  { name: 'OpenCV', category: 'ai', categoryLabel: 'AI & MACHINE LEARNING', icon: SiOpencv, iconColor: '#5C3EE8', proficiency: 75, bgGlow: 'rgba(92,62,232,0.25)' },
  { name: 'Scikit-learn', category: 'ai', categoryLabel: 'AI & MACHINE LEARNING', icon: SiScikitlearn, iconColor: '#F7931E', proficiency: 78, bgGlow: 'rgba(247,147,30,0.25)' },
  { name: 'NumPy', category: 'ai', categoryLabel: 'AI & MACHINE LEARNING', icon: SiNumpy, iconColor: '#4DABCF', proficiency: 85, bgGlow: 'rgba(77,171,207,0.25)' },
  { name: 'Pandas', category: 'ai', categoryLabel: 'AI & MACHINE LEARNING', icon: SiPandas, iconColor: '#150458', proficiency: 80, bgGlow: 'rgba(139,92,246,0.3)' },

  // Cloud & DevOps
  { name: 'Docker', category: 'cloud', categoryLabel: 'CLOUD & DEVOPS', icon: SiDocker, iconColor: '#2496ED', proficiency: 70, bgGlow: 'rgba(36,150,237,0.25)' },
  { name: 'Git', category: 'cloud', categoryLabel: 'CLOUD & DEVOPS', icon: SiGit, iconColor: '#F05032', proficiency: 85, bgGlow: 'rgba(240,80,50,0.25)' },
  { name: 'GitHub', category: 'cloud', categoryLabel: 'CLOUD & DEVOPS', icon: SiGithub, iconColor: '#FFFFFF', proficiency: 85, bgGlow: 'rgba(255,255,255,0.2)' },
  { name: 'Linux', category: 'cloud', categoryLabel: 'CLOUD & DEVOPS', icon: SiLinux, iconColor: '#FCC624', proficiency: 75, bgGlow: 'rgba(252,198,36,0.25)' },
  { name: 'AWS', category: 'cloud', categoryLabel: 'CLOUD & DEVOPS', icon: TbBrandAws, iconColor: '#FF9900', proficiency: 60, bgGlow: 'rgba(255,153,0,0.25)' },

  // Tools
  { name: 'VS Code', category: 'tools', categoryLabel: 'TOOLS', icon: VscCode, iconColor: '#007ACC', proficiency: 90, bgGlow: 'rgba(0,122,204,0.25)' },
  { name: 'Figma', category: 'tools', categoryLabel: 'TOOLS', icon: SiFigma, iconColor: '#F24E1E', proficiency: 70, bgGlow: 'rgba(242,78,30,0.25)' },
  { name: 'NPM', category: 'tools', categoryLabel: 'TOOLS', icon: SiNpm, iconColor: '#CB3837', proficiency: 85, bgGlow: 'rgba(203,56,55,0.25)' },
  { name: 'GitHub Desktop', category: 'tools', categoryLabel: 'TOOLS', icon: SiGithub, iconColor: '#A78BFA', proficiency: 80, bgGlow: 'rgba(167,139,250,0.25)' },
]

const CATEGORIES = [
  { id: 'all', label: 'All Skills', icon: HiViewGrid },
  { id: 'programming', label: 'Programming Languages', icon: HiCodeBracket },
  { id: 'frameworks', label: 'Frameworks & Libraries', icon: HiServer },
  { id: 'cloud', label: 'Cloud & DevOps', icon: HiCloud },
  { id: 'databases', label: 'Databases', icon: HiDatabase },
  { id: 'ai', label: 'AI & ML', icon: HiCpuChip },
  { id: 'tools', label: 'Tools', icon: HiWrenchScrewdriver },
]

function getBarColor(pct: number): string {
  if (pct >= 80) return 'linear-gradient(90deg, #34D399 0%, #10B981 100%)'
  if (pct >= 65) return 'linear-gradient(90deg, #60A5FA 0%, #3B82F6 100%)'
  if (pct >= 50) return 'linear-gradient(90deg, #FBBF24 0%, #F59E0B 100%)'
  return 'linear-gradient(90deg, #F87171 0%, #EF4444 100%)'
}

function getBadgeStyle(pct: number): React.CSSProperties {
  if (pct >= 80) {
    return {
      background: 'rgba(52, 211, 153, 0.12)',
      color: '#34D399',
      borderColor: 'rgba(52, 211, 153, 0.35)',
    }
  }
  if (pct >= 65) {
    return {
      background: 'rgba(96, 165, 250, 0.12)',
      color: '#60A5FA',
      borderColor: 'rgba(96, 165, 250, 0.35)',
    }
  }
  if (pct >= 50) {
    return {
      background: 'rgba(251, 191, 36, 0.12)',
      color: '#FBBF24',
      borderColor: 'rgba(251, 191, 36, 0.35)',
    }
  }
  return {
    background: 'rgba(248, 113, 113, 0.12)',
    color: '#F87171',
    borderColor: 'rgba(248, 113, 113, 0.35)',
  }
}

/* ── 1. Simple Logo Card (used in "All Skills" tab) ── */
const SimpleLogoCard = ({ skill, index }: { skill: Skill; index: number }) => {
  const Icon = skill.icon
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.25, delay: index * 0.015 }}
      whileHover={{ y: -5, scale: 1.05 }}
      className="group relative flex flex-col items-center justify-center p-4 rounded-2xl cursor-pointer transition-all duration-300 min-h-[105px]"
      style={{
        background: 'rgba(11, 17, 33, 0.75)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      }}
    >
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at center, ${skill.bgGlow || 'rgba(139,92,246,0.3)'} 0%, transparent 70%)`,
          border: `1.5px solid ${skill.iconColor}66`,
          boxShadow: `0 0 20px ${skill.bgGlow || 'rgba(139,92,246,0.25)'}`,
        }}
      />
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{
          duration: 3.2 + (index % 4) * 0.4,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
          delay: (index % 5) * 0.2,
        }}
        className="relative z-10 flex items-center justify-center rounded-xl mb-2 transition-transform duration-300 group-hover:scale-110"
        style={{
          width: 48,
          height: 48,
          background: skill.bgGlow ? skill.bgGlow : 'rgba(255,255,255,0.06)',
          border: `1px solid ${skill.iconColor}44`,
          boxShadow: `0 4px 14px ${skill.iconColor}22`,
        }}
      >
        <Icon style={{ color: skill.iconColor, fontSize: 24, filter: `drop-shadow(0 0 6px ${skill.iconColor}88)` }} />
      </motion.div>
      <span
        className="relative z-10 font-bold text-xs text-[#E2E8F0] group-hover:text-white transition-colors duration-200 text-center leading-tight max-w-full truncate px-1"
        style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.01em' }}
      >
        {skill.name}
      </span>
    </motion.div>
  )
}

/* ── 2. Detailed Progress Card (used in specific category tabs) ── */
const DetailedSkillCard = ({ skill, index }: { skill: Skill; index: number }) => {
  const Icon = skill.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.035 }}
      whileHover={{ y: -5 }}
      className="group relative rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between min-h-[145px]"
      style={{
        background: 'rgba(13, 21, 39, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Ambient hover glow */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at top right, ${skill.bgGlow || 'rgba(139,92,246,0.2)'} 0%, transparent 70%)`,
          border: `1.5px solid ${skill.iconColor}55`,
          boxShadow: `0 0 30px ${skill.bgGlow || 'rgba(139,92,246,0.2)'}`,
        }}
      />

      {/* Top Section: Icon + Info + Badge */}
      <div className="relative z-10 flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className="flex items-center justify-center rounded-2xl shrink-0 transition-transform duration-300 group-hover:scale-105"
            style={{
              width: 48,
              height: 48,
              background: skill.bgGlow || 'rgba(255,255,255,0.06)',
              border: `1px solid ${skill.iconColor}44`,
              boxShadow: `0 4px 18px ${skill.iconColor}25`,
            }}
          >
            <Icon style={{ color: skill.iconColor, fontSize: 24, filter: `drop-shadow(0 0 6px ${skill.iconColor}aa)` }} />
          </div>
          <div className="min-w-0">
            <h4
              className="font-bold text-white text-base sm:text-lg truncate leading-tight mb-1"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {skill.name}
            </h4>
            <span
              className="block text-xs font-extrabold text-[#64748B] uppercase tracking-wider truncate"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {skill.categoryLabel}
            </span>
          </div>
        </div>

        {/* % Badge */}
        <span
          className="shrink-0 text-xs font-extrabold px-3 py-1 rounded-full border shadow-sm"
          style={getBadgeStyle(skill.proficiency)}
        >
          {skill.proficiency}%
        </span>
      </div>

      {/* Bottom Section: Progress Bar Track & Level Labels */}
      <div className="relative z-10 w-full mt-1">
        <div className="w-full rounded-full h-2 bg-slate-900/90 p-[1px] border border-white/10 overflow-hidden mb-2 shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${skill.proficiency}%` }}
            transition={{ duration: 0.85, delay: index * 0.035 + 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full shadow-md"
            style={{ background: getBarColor(skill.proficiency) }}
          />
        </div>

        <div className="flex justify-between items-center text-xs font-semibold text-[#64748B]">
          <span>Basic</span>
          <span className="text-[#94A3B8]">Advanced</span>
          <span>Expert</span>
        </div>
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all')

  const filtered = activeTab === 'all'
    ? ALL_SKILLS
    : ALL_SKILLS.filter(s => s.category === activeTab)

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden"
      style={{
        paddingTop: '110px',
        paddingBottom: '140px',
        background: 'linear-gradient(180deg, #050811 0%, #080D1C 100%)',
      }}
    >
      {/* Ambient background lighting */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 1000,
          height: 650,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.14), transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
      <div
        className="absolute bottom-10 right-10 pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.1), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      <div className="global-container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center text-center w-full mx-auto"
          style={{ marginBottom: '44px' }}
        >
          {/* Heading */}
          <h2
            className="font-extrabold text-white tracking-tight text-center"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
              lineHeight: 1.15,
              marginBottom: '14px',
            }}
          >
            Skills &amp;{' '}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#60A5FA] to-[#38BDF8] bg-clip-text text-transparent inline-block">
              Technologies
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className="text-[#94A3B8] font-medium max-w-2xl text-center leading-relaxed"
            style={{
              fontSize: 'clamp(0.95rem, 1.2vw, 1.1rem)',
            }}
          >
            Technologies and tools I use to build modern AI and Full Stack applications.
          </p>
        </motion.div>

        {/* ── Category Filter Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-wrap justify-center items-center gap-3"
          style={{ marginBottom: '48px' }}
        >
          {CATEGORIES.map(tab => {
            const isActive = activeTab === tab.id
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: isActive ? '#FFFFFF' : '#94A3B8',
                  background: isActive
                    ? 'linear-gradient(135deg, #7C3AED 0%, #6366F1 50%, #3B82F6 100%)'
                    : 'rgba(15, 23, 42, 0.7)',
                  border: isActive
                    ? '1px solid rgba(167, 139, 250, 0.6)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                  boxShadow: isActive
                    ? '0 6px 25px rgba(124, 58, 237, 0.45), 0 0 0 1px rgba(124, 58, 237, 0.2)'
                    : 'inset 0 1px 0 rgba(255, 255, 255, 0.04)',
                  backdropFilter: 'blur(12px)',
                  cursor: 'pointer',
                }}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#94A3B8]'}`} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </motion.div>

        {/* ── Skill Cards Glass Container Panel ── */}
        <div
          className="rounded-3xl p-5 sm:p-8"
          style={{
            background: 'rgba(8, 14, 28, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={
                activeTab === 'all'
                  ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-3.5 sm:gap-4'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6'
              }
            >
              {filtered.map((skill, index) =>
                activeTab === 'all' ? (
                  <SimpleLogoCard key={skill.name} skill={skill} index={index} />
                ) : (
                  <DetailedSkillCard key={skill.name} skill={skill} index={index} />
                )
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}

export default Skills



