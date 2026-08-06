import { motion } from 'framer-motion'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import { HiMail, HiLocationMarker, HiChevronRight, HiBadgeCheck, HiLightningBolt } from 'react-icons/hi'
import { HiHome, HiUser, HiCodeBracket, HiBriefcase, HiAcademicCap, HiEnvelope } from 'react-icons/hi2'
import { useSmoothScrollTo } from '../hooks/useSmoothScrollTo'
import { assets } from '../config/portfolio'

const navLinks = [
  { name: 'Home', href: '#home', icon: HiHome },
  { name: 'About', href: '#about', icon: HiUser },
  { name: 'Skills', href: '#skills', icon: HiLightningBolt },
  { name: 'Projects', href: '#projects', icon: HiCodeBracket },
  { name: 'Experience', href: '#experience', icon: HiBriefcase },
  { name: 'Education', href: '#education', icon: HiAcademicCap },
  { name: 'Certificates', href: '#certifications', icon: HiBadgeCheck },
  { name: 'Contact', href: '#contact', icon: HiEnvelope },
]

const contactCards = [
  {
    icon: HiMail,
    label: 'Email',
    value: 'sivakumarkoduru3@gmail.com',
    href: 'mailto:sivakumarkoduru3@gmail.com',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/siva6304',
    href: 'https://www.linkedin.com/in/siva6304',
  },
  {
    icon: SiGithub,
    label: 'GitHub',
    value: 'github.com/sivakumr91',
    href: 'https://github.com/sivakumr91',
  },
  {
    icon: HiLocationMarker,
    label: 'Location',
    value: 'Andhra Pradesh, India',
    href: null,
  },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const scrollTo = useSmoothScrollTo()

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollTo(href)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  }

  return (
    <footer className="relative overflow-hidden" style={{
      background: 'linear-gradient(180deg, #070B1A, #0B1024)',
      minHeight: '500px',
    }}>
      {/* Soft purple radial glows in corners */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none" style={{
        background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)',
        filter: 'blur(80px)',
        transform: 'translate(-30%, -30%)',
      }} />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none" style={{
        background: 'radial-gradient(circle, rgba(96,165,250,0.12), transparent 70%)',
        filter: 'blur(80px)',
        transform: 'translate(30%, 30%)',
      }} />

      <div className="global-container relative z-10" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="w-full"
          style={{
            background: 'rgba(18,24,45,0.75)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(138,92,246,0.18)',
            borderRadius: '32px',
            boxShadow: '0 20px 80px rgba(124,58,237,0.15)',
            padding: '64px',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[72px]" style={{ alignItems: 'start' }}>
            {/* ===== LEFT COLUMN ===== */}
            <motion.div variants={itemVariants} className="flex flex-col items-start">
              {/* Avatar */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative mb-6"
              >
                <div className="absolute -inset-3 rounded-full opacity-50" style={{
                  background: 'radial-gradient(circle, rgba(139,92,246,0.3), transparent 70%)',
                  filter: 'blur(12px)',
                }} />
                <div className="relative w-[110px] h-[110px] rounded-full bg-[#050816] flex items-center justify-center shadow-2xl overflow-hidden border border-[#8B5CF6]/40">
                  <img src={assets.logo} alt="SK Logo" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* Name */}
              <h3 className="font-[family-name:var(--font-heading)] font-extrabold text-white leading-tight mb-3" style={{
                fontSize: 'clamp(36px, 3.5vw, 48px)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-1px',
              }}>
                Venkata Siva<br />
                Kumar{' '}
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#60A5FA] bg-clip-text text-transparent">
                  Koduru
                </span>
              </h3>

              {/* Subtitle */}
              <span className="text-[24px] font-bold font-[family-name:var(--font-heading)] bg-gradient-to-r from-[#8B5CF6] to-[#60A5FA] bg-clip-text text-transparent mb-6">
                AI Engineer
              </span>

              {/* Description */}
              <p className="text-base leading-[1.8] mb-9" style={{ color: '#AAB3C8', maxWidth: '420px' }}>
                Building intelligent AI solutions, modern web applications, and scalable full-stack software with a passion for clean code and exceptional user experiences.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-4">
                <motion.a
                  href="https://github.com/sivakumr91"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: '60px',
                    height: '60px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#A8B0C5',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(139,92,246,0.15)'
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'
                    e.currentTarget.style.color = '#8B5CF6'
                    e.currentTarget.style.boxShadow = '0 0 25px rgba(139,92,246,0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = '#A8B0C5'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                  aria-label="GitHub"
                >
                  <SiGithub className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/siva6304"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: '60px',
                    height: '60px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#A8B0C5',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(139,92,246,0.15)'
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'
                    e.currentTarget.style.color = '#8B5CF6'
                    e.currentTarget.style.boxShadow = '0 0 25px rgba(139,92,246,0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = '#A8B0C5'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="mailto:sivakumarkoduru3@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: '60px',
                    height: '60px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#A8B0C5',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(139,92,246,0.15)'
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'
                    e.currentTarget.style.color = '#8B5CF6'
                    e.currentTarget.style.boxShadow = '0 0 25px rgba(139,92,246,0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = '#A8B0C5'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                  aria-label="Email"
                >
                  <HiMail className="w-6 h-6" />
                </motion.a>
              </div>
            </motion.div>

            {/* ===== CENTER COLUMN ===== */}
            <motion.div variants={itemVariants} className="flex flex-col">
              <h4 className="text-[30px] font-extrabold font-[family-name:var(--font-heading)] bg-gradient-to-r from-[#8B5CF6] to-[#60A5FA] bg-clip-text text-transparent mb-8">
                Navigation
              </h4>
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      whileHover={{ x: 6 }}
                      className="group flex items-center justify-between transition-all duration-300 cursor-pointer"
                      style={{
                        height: '52px',
                        padding: '0 18px',
                        borderRadius: '16px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(139,92,246,0.1)'
                        e.currentTarget.style.borderColor = 'rgba(139,92,246,0.25)'
                        e.currentTarget.style.boxShadow = '0 0 20px rgba(139,92,246,0.1)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-[18px] h-[18px]" style={{ color: '#8B5CF6' }} />
                        <span className="text-base font-medium text-[#A8B0C5] group-hover:text-white transition-colors duration-300">
                          {link.name}
                        </span>
                      </div>
                      <HiChevronRight className="w-4 h-4 text-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>

            {/* ===== RIGHT COLUMN ===== */}
            <motion.div variants={itemVariants} className="flex flex-col">
              <h4 className="text-[30px] font-extrabold font-[family-name:var(--font-heading)] bg-gradient-to-r from-[#8B5CF6] to-[#60A5FA] bg-clip-text text-transparent mb-8">
                Contact Information
              </h4>
              <div className="flex flex-col gap-4">
                {contactCards.map((card) => {
                  const Icon = card.icon
                  const CardWrapper = card.href ? 'a' : 'div'
                  const wrapperProps = card.href
                    ? { href: card.href, target: '_blank', rel: 'noopener noreferrer' }
                    : {}

                  return (
                    <motion.div
                      key={card.label}
                      whileHover={{ y: -2, scale: 1.01 }}
                    >
                      <CardWrapper
                        {...wrapperProps}
                        className="group flex items-center gap-4 transition-all duration-300 cursor-pointer"
                        style={{
                          height: '95px',
                          padding: '0 24px',
                          borderRadius: '22px',
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.06)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(139,92,246,0.08)'
                          e.currentTarget.style.borderColor = 'rgba(139,92,246,0.2)'
                          e.currentTarget.style.boxShadow = '0 0 25px rgba(139,92,246,0.08)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                          e.currentTarget.style.boxShadow = 'none'
                        }}
                      >
                        <div className="flex items-center justify-center shrink-0" style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '16px',
                          background: 'rgba(139,92,246,0.12)',
                          border: '1px solid rgba(139,92,246,0.2)',
                          color: '#8B5CF6',
                        }}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium uppercase tracking-wider mb-0.5" style={{ color: '#6B7280' }}>
                            {card.label}
                          </p>
                          <p className="text-sm font-medium text-white truncate">
                            {card.value}
                          </p>
                        </div>
                      </CardWrapper>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex items-center justify-center my-10"
        >
          <div className="w-full h-px" style={{
            background: 'linear-gradient(90deg, transparent, rgba(138,92,246,0.2), transparent)',
          }} />
          <div className="absolute w-3 h-3 rounded-full" style={{
            background: 'rgba(139,92,246,0.5)',
            boxShadow: '0 0 15px rgba(139,92,246,0.4)',
          }} />
        </motion.div>

        {/* Bottom Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-sm font-medium" style={{ color: '#6B7280' }}>
            &copy; {currentYear}{' '}
            <span className="font-semibold text-white">
              Venkata Siva Kumar{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#60A5FA] bg-clip-text text-transparent font-semibold">
                Koduru
              </span>
            </span>
            . All Rights Reserved.
          </p>
          <p className="text-xs mt-2" style={{ color: '#4B5563' }}>
            Designed &amp; Developed by{' '}
            <span className="font-medium text-white">
              Venkata Siva Kumar{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#60A5FA] bg-clip-text text-transparent font-medium">
                Koduru
              </span>
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
