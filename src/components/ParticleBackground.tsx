import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  blinkPhase: number
  blinkSpeed: number
}

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []
    let stars: Particle[] = []
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createParticles = () => {
      // Very low density, extremely subtle particles
      const count = Math.min(Math.floor(window.innerWidth * 0.015), 20)
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.2 + 0.3,
        speedX: (Math.random() - 0.5) * 0.08,
        speedY: (Math.random() - 0.5) * 0.08,
        opacity: Math.random() * 0.08 + 0.02,
        blinkPhase: Math.random() * Math.PI * 2,
        blinkSpeed: Math.random() * 0.01 + 0.003,
      }))

      // Tiny star-like blinking particles - very sparse
      const starCount = Math.min(Math.floor(window.innerWidth * 0.01), 12)
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 0.6 + 0.1,
        speedX: 0,
        speedY: 0,
        opacity: Math.random() * 0.12 + 0.03,
        blinkPhase: Math.random() * Math.PI * 2,
        blinkSpeed: Math.random() * 0.02 + 0.008,
      }))
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.008

      // Very soft purple glow at top-right
      const gradient1 = ctx.createRadialGradient(
        canvas.width * 0.85, 0, 0,
        canvas.width * 0.85, 0, canvas.height * 0.5
      )
      gradient1.addColorStop(0, 'rgba(139, 92, 246, 0.04)')
      gradient1.addColorStop(0.5, 'rgba(139, 92, 246, 0.015)')
      gradient1.addColorStop(1, 'rgba(139, 92, 246, 0)')
      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Very soft blue glow at bottom-left
      const gradient2 = ctx.createRadialGradient(
        0, canvas.height * 0.8, 0,
        0, canvas.height * 0.8, canvas.width * 0.4
      )
      gradient2.addColorStop(0, 'rgba(96, 165, 250, 0.03)')
      gradient2.addColorStop(0.5, 'rgba(96, 165, 250, 0.01)')
      gradient2.addColorStop(1, 'rgba(96, 165, 250, 0)')
      ctx.fillStyle = gradient2
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw regular particles (purple tinted, very subtle)
      particles.forEach((particle) => {
        particle.x += particle.speedX
        particle.y += particle.speedY

        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(139, 92, 246, ${particle.opacity})`
        ctx.fill()
      })

      // Draw blinking stars
      stars.forEach((star) => {
        const blink = Math.sin(time * star.blinkSpeed * 20 + star.blinkPhase) * 0.5 + 0.5
        const starOpacity = star.opacity * (0.2 + blink * 0.8)

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${starOpacity})`
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    resize()
    createParticles()
    animate()

    window.addEventListener('resize', () => {
      resize()
      createParticles()
    })

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.5 }}
    />
  )
}

export default ParticleBackground
