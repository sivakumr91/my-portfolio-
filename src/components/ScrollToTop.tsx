import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowUp } from 'react-icons/hi'
import { useSmoothScrollTo } from '../hooks/useSmoothScrollTo'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)
  const scrollTo = useSmoothScrollTo()

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    scrollTo('#home')
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-2xl bg-[#111827] border border-white/10 shadow-lg shadow-indigo-500/10 flex items-center justify-center text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all duration-300 group"
          aria-label="Scroll to top"
        >
          <HiArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop
