import { motion } from 'framer-motion'
import { HiHome, HiUser, HiCodeBracket, HiBriefcase } from 'react-icons/hi2'
import { HiMail } from 'react-icons/hi'
import { useState, useEffect } from 'react'
import { useSmoothScrollTo } from '../hooks/useSmoothScrollTo'

const navItems = [
  { icon: HiHome, label: 'Home', href: '#home' },
  { icon: HiUser, label: 'About', href: '#about' },
  { icon: HiCodeBracket, label: 'Projects', href: '#projects' },
  { icon: HiBriefcase, label: 'Experience', href: '#experience' },
  { icon: HiMail, label: 'Contact', href: '#contact' },
]

const BottomNav = () => {
  const [activeSection, setActiveSection] = useState('home')
  const scrollTo = useSmoothScrollTo()

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.slice(1))
      for (const section of sections.reverse()) {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollTo(href)
  }

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 1 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden"
    >
      <nav className="flex items-center gap-1 px-2 py-2 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200 dark:border-gray-700 shadow-xl shadow-indigo-500/10">
        {navItems.map((item) => {
          const isActive = activeSection === item.href.slice(1)
          return (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </a>
          )
        })}
      </nav>
    </motion.div>
  )
}

export default BottomNav

