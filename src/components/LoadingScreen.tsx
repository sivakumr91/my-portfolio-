import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { assets } from '../config/portfolio'

const LoadingScreen = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816]"
        >
          {/* Subtle Ambient Background Glow */}
          <div
            className="absolute w-96 h-96 rounded-full pointer-events-none opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, rgba(59,130,246,0.2) 50%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />

          {/* Central Animated Container - Fixed 180x180 Box */}
          <div className="relative w-44 h-44 flex items-center justify-center">
            {/* Outer Counter-Rotating Dashed Tech Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-[#8B5CF6]/30"
            />

            {/* Glowing Gradient Spin Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 rounded-full border-2 border-transparent border-t-[#8B5CF6] border-r-[#60A5FA]"
            />

            {/* Inner Counter-Spinning Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-5 rounded-full border-2 border-transparent border-b-[#34D399] border-l-[#7C3AED]"
            />

            {/* Pulsing Core SK Logo Badge */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative z-10 w-20 h-20 rounded-full bg-[#0B1120] p-1 shadow-[0_0_35px_rgba(139,92,246,0.4)] border border-[#8B5CF6]/40 flex items-center justify-center overflow-hidden"
            >
              <img
                src={assets.logo}
                alt="SK Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </motion.div>
          </div>

          {/* Loading Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#94A3B8] font-[family-name:var(--font-body)]">
              Loading Portfolio
            </span>

            {/* Sleek Animated Progress Bar */}
            <div className="w-48 h-1 rounded-full bg-[#1E293B] overflow-hidden relative">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LoadingScreen
