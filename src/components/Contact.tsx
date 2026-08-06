import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { HiArrowUpRight, HiPaperAirplane } from 'react-icons/hi2'
import { HiMail, HiDownload, HiLightningBolt, HiBriefcase, HiChat, HiShieldCheck, HiCheckCircle, HiXCircle, HiX } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { assets } from '../config/portfolio'

// ===== EmailJS Configuration =====
// 1. Create a free account at https://www.emailjs.com
// 2. Add an email service (Gmail / Outlook etc.) → copy SERVICE_ID
// 3. Create an email template → copy TEMPLATE_ID
// 4. Copy your PUBLIC_KEY from Account → General
// 5. Fill these in the project's `.env` file (see .env.example)
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const RECIPIENT_EMAIL = 'sivakumarkoduru3@gmail.com'

// EmailJS is configured only when ALL three values are set and are not placeholders
const EMAILJS_IS_CONFIGURED =
  !!EMAILJS_SERVICE_ID &&
  !!EMAILJS_TEMPLATE_ID &&
  !!EMAILJS_PUBLIC_KEY &&
  !EMAILJS_SERVICE_ID.startsWith('YOUR_') &&
  !EMAILJS_TEMPLATE_ID.startsWith('YOUR_') &&
  !EMAILJS_PUBLIC_KEY.startsWith('YOUR_')

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type ToastState = {
  type: 'success' | 'error'
  message: string
} | null

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState<ToastState>(null)
  const toastTimer = useRef<number | null>(null)

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message })
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 4500)
  }

  const validate = (): string | null => {
    if (!formData.name.trim()) return 'Please enter your name.'
    if (!formData.email.trim()) return 'Please enter your email address.'
    if (!EMAIL_REGEX.test(formData.email.trim())) return 'Please enter a valid email address.'
    if (!formData.subject.trim()) return 'Please enter a subject.'
    if (!formData.message.trim()) return 'Please write a message.'
    return null
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Prevent duplicate submissions
    if (sending) return

    // Validate all fields + email format
    const error = validate()
    if (error) {
      showToast('error', error)
      return
    }

    // Fallback: if EmailJS isn't configured, open the user's email client
    // with the message pre-filled via a mailto link. This guarantees the
    // form is always functional regardless of configuration.
    if (!EMAILJS_IS_CONFIGURED) {
      const subject = encodeURIComponent(formData.subject)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )
      window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`
      showToast(
        'success',
        'Opening your email app to send your message. Thank you!'
      )
      // Clear the form after opening the mail client
      setFormData({ name: '', email: '', subject: '', message: '' })
      formRef.current?.reset()
      return
    }

    setSending(true)

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: RECIPIENT_EMAIL,
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      showToast('success', '✅ Message sent successfully!')
      // Clear the form after successful submission
      setFormData({ name: '', email: '', subject: '', message: '' })
      formRef.current?.reset()
    } catch {
      showToast('error', '❌ Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  const contactInfo = [
    {
      icon: HiMail,
      title: 'Email',
      value: 'sivakumarkoduru3@gmail.com',
      href: 'mailto:sivakumarkoduru3@gmail.com',
    },
    {
      icon: FaLinkedinIn,
      title: 'LinkedIn',
      value: 'linkedin.com/in/siva6304',
      href: 'https://linkedin.com/in/siva6304',
    },
    {
      icon: FaGithub,
      title: 'GitHub',
      value: 'github.com/sivakumr91',
      href: 'https://github.com/sivakumr91',
    },
  ]

  const features = [
    {
      icon: HiLightningBolt,
      title: 'Quick Response',
      description: 'I usually reply within 24 hours',
    },
    {
      icon: HiBriefcase,
      title: 'Open to Opportunities',
      description: 'Internships • Freelance • Full-Time',
    },
    {
      icon: HiChat,
      title: 'Let\'s Connect',
      description: 'Happy to discuss exciting projects',
    },
    {
      icon: HiShieldCheck,
      title: 'Professional Support',
      description: 'Friendly, reliable and collaborative',
    },
  ]

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden"
      style={{
        paddingTop: '120px',
        paddingBottom: '120px',
        background: 'linear-gradient(180deg, #060913 0%, #0B1024 100%)',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* ===== Background Details ===== */}
      {/* Soft purple radial glows in corners */}
      <div className="absolute top-0 -left-48 w-[700px] h-[700px] bg-purple-500/[0.07] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 -right-48 w-[700px] h-[700px] bg-indigo-500/[0.06] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/[0.04] rounded-full blur-[140px] pointer-events-none" />

      {/* Tiny stars / particles (≈5% opacity) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(22)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-white"
            style={{
              left: `${(i * 4.55 + 12) % 100}%`,
              top: `${(i * 7.31 + 8) % 100}%`,
              opacity: 0.025 + (i % 5) * 0.012,
            }}
            animate={{ opacity: [0.02, 0.06, 0.02] }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(139,92,246,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.025) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      {/* Abstract flowing neon wave (bottom) */}
      <svg
        className="absolute bottom-0 left-0 w-full h-[240px] pointer-events-none"
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 160 C240 90 420 220 720 160 C1020 100 1200 200 1440 140 V240 H0 Z"
          fill="url(#contactWaveGradient)"
          opacity="0.5"
        />
        <defs>
          <linearGradient id="contactWaveGradient" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(124,92,255,0.1)" />
            <stop offset="50%" stopColor="rgba(139,92,246,0.18)" />
            <stop offset="100%" stopColor="rgba(79,139,255,0.1)" />
          </linearGradient>
        </defs>
      </svg>

      <div className="global-container relative z-10">
        {/* ===== Section Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Small Label */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#8B5CF6]/60" />
            <span
              className="text-[11px] font-bold text-[#8B5CF6] uppercase tracking-[0.35em]"
              style={{
                fontFamily: 'Inter, sans-serif',
                textShadow: '0 0 20px rgba(139,92,246,0.5)',
              }}
            >
              Contact
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#8B5CF6]/60" />
          </div>

          {/* Main Title */}
          <h2
            className="font-[family-name:var(--font-heading)] font-extrabold leading-[1.1] tracking-tight text-white"
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              marginTop: '20px',
              marginBottom: '14px',
            }}
          >
            Get In{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#4F8BFF] bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className="text-[#64748B] mx-auto text-center"
            style={{
              fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
              maxWidth: '560px',
              marginLeft: 'auto',
              marginRight: 'auto',
              marginBottom: '64px',
              lineHeight: 1.75,
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Have a project idea, internship opportunity, or collaboration? Feel
            free to reach out. I’ll respond as soon as possible.
          </p>
        </motion.div>

        {/* ===== Main Layout ===== */}
        <div
          className="grid lg:grid-cols-[420px_1fr] gap-12"
          style={{ gap: '48px' }}
        >
          {/* ===== LEFT — Contact Information Card ===== */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div
              className="rounded-[30px] h-full"
              style={{
                background: 'rgba(18,22,40,0.82)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(139,92,246,0.18)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 50px rgba(139,92,246,0.06)',
                padding: '34px',
              }}
            >
              <div className="flex flex-col gap-4">
                {/* Contact info cards */}
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <motion.a
                      key={info.title}
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="group flex items-center gap-4 rounded-[20px] p-4 transition-all duration-300"
                      style={{
                        background: 'rgba(12,16,32,0.75)',
                        border: '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      {/* Icon */}
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(139,92,246,0.4)]"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(139,92,246,0.22), rgba(99,102,241,0.22))',
                          border: '1px solid rgba(139,92,246,0.25)',
                        }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>

                      {/* Text */}
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-[13px] font-medium text-[#8B93A8] uppercase tracking-[0.12em]"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {info.title}
                        </p>
                        <p
                          className="text-[15px] font-semibold text-[#F8FAFC] truncate mt-0.5 group-hover:text-white transition-colors"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {info.value}
                        </p>
                      </div>

                      {/* External link icon */}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:text-[#A78BFA] group-hover:bg-[#8B5CF6]/10 group-hover:border-[#8B5CF6]/30"
                        style={{
                          border: '1px solid rgba(255,255,255,0.06)',
                          color: '#6B7280',
                        }}
                      >
                        <HiArrowUpRight className="w-5 h-5" />
                      </div>
                    </motion.a>
                  )
                })}

                {/* Download Resume Card — premium gradient */}
                <motion.a
                  href={assets.resume}
                  download
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="group relative overflow-hidden rounded-[20px] p-5 flex items-center gap-4 transition-all duration-300"
                  style={{
                    background:
                      'linear-gradient(135deg, #8B5CF6 0%, #6366F1 50%, #4F8BFF 100%)',
                    boxShadow: '0 12px 40px rgba(139,92,246,0.3)',
                  }}
                >
                  {/* Glow overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse at center, rgba(255,255,255,0.18), transparent 70%)',
                    }}
                  />

                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 backdrop-blur-sm group-hover:scale-105 transition-transform duration-300"
                  >
                    <HiDownload className="w-6 h-6 text-white" />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0 relative z-10">
                    <p
                      className="text-white font-bold text-[17px]"
                      style={{ fontFamily: 'var(--font-heading), sans-serif' }}
                    >
                      Download Resume
                    </p>
                    <p
                      className="text-white/75 text-[13px] mt-0.5 truncate"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Latest ATS Optimized Resume
                    </p>
                  </div>

                  {/* Download icon right */}
                  <div
                    className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 backdrop-blur-sm group-hover:translate-x-0.5 transition-transform duration-300"
                  >
                    <HiDownload className="w-5 h-5 text-white" />
                  </div>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* ===== RIGHT — Premium Contact Form ===== */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <form
              onSubmit={handleSubmit}
              className="h-full rounded-[32px]"
              style={{
                background: 'rgba(18,22,40,0.82)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(139,92,246,0.18)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 50px rgba(139,92,246,0.06)',
                padding: '42px',
              }}
            >
              <div className="flex flex-col gap-5">
                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[#E2E8F0] mb-2.5"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full text-[15px] outline-none transition-all duration-300"
                      style={{
                        height: '62px',
                        borderRadius: '18px',
                        background: 'rgba(12,16,32,0.95)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        padding: '0 20px',
                        color: '#F8FAFC',
                        fontFamily: 'Inter, sans-serif',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(139,92,246,0.6)'
                        e.currentTarget.style.boxShadow = '0 0 0 4px rgba(139,92,246,0.12)'
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#E2E8F0] mb-2.5"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full text-[15px] outline-none transition-all duration-300"
                      style={{
                        height: '62px',
                        borderRadius: '18px',
                        background: 'rgba(12,16,32,0.95)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        padding: '0 20px',
                        color: '#F8FAFC',
                        fontFamily: 'Inter, sans-serif',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(139,92,246,0.6)'
                        e.currentTarget.style.boxShadow = '0 0 0 4px rgba(139,92,246,0.12)'
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-[#E2E8F0] mb-2.5"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this regarding?"
                    className="w-full text-[15px] outline-none transition-all duration-300"
                    style={{
                      height: '62px',
                      borderRadius: '18px',
                      background: 'rgba(12,16,32,0.95)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      padding: '0 20px',
                      color: '#F8FAFC',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(139,92,246,0.6)'
                      e.currentTarget.style.boxShadow = '0 0 0 4px rgba(139,92,246,0.12)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#E2E8F0] mb-2.5"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    className="w-full text-[15px] outline-none resize-none transition-all duration-300"
                    style={{
                      height: '220px',
                      borderRadius: '18px',
                      background: 'rgba(12,16,32,0.95)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      padding: '20px',
                      color: '#F8FAFC',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(139,92,246,0.6)'
                      e.currentTarget.style.boxShadow = '0 0 0 4px rgba(139,92,246,0.12)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  />
                </div>

{/* Send Button */}
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={sending ? {} : { y: -3 }}
                  whileTap={sending ? {} : { scale: 0.98 }}
                  className="group relative w-full overflow-hidden rounded-[18px] text-white font-bold text-[16px] flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{
                    height: '66px',
                    background:
                      'linear-gradient(135deg, #8B5CF6 0%, #6366F1 50%, #4F8BFF 100%)',
                    boxShadow: sending ? 'none' : '0 14px 40px rgba(139,92,246,0.32)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {/* Animated gradient shine */}
                  {!sending && (
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.22) 50%, transparent 80%)',
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 2.5s linear infinite',
                      }}
                    />
                  )}
                  {sending ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <HiPaperAirplane className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* ===== Bottom Feature Bar ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 rounded-[28px]"
            style={{
              background: 'rgba(18,22,40,0.6)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              border: '1px solid rgba(139,92,246,0.15)',
              boxShadow: '0 16px 48px rgba(0,0,0,0.25)',
              padding: '28px 20px',
            }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group flex items-start gap-4 rounded-[18px] p-4 transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(79,139,255,0.2))',
                      border: '1px solid rgba(139,92,246,0.22)',
                    }}
                  >
                    <Icon className="w-5 h-5 text-[#A78BFA]" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-[15px] font-semibold text-[#F8FAFC]"
                      style={{ fontFamily: 'var(--font-heading), sans-serif' }}
                    >
                      {feature.title}
                    </p>
                    <p
                      className="text-[13px] text-[#8B93A8] leading-snug mt-1"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Shimmer keyframe animation */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      {/* ===== Premium Toast Notification ===== */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[999] w-[calc(100%-2rem)] max-w-md"
          >
            <div
              className="relative overflow-hidden rounded-[20px] p-4 pl-5 pr-12 flex items-center gap-3.5"
              style={{
                background: 'rgba(18,22,40,0.92)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: toast.type === 'success'
                  ? '1px solid rgba(52,211,153,0.28)'
                  : '1px solid rgba(248,113,113,0.28)',
                boxShadow:
                  '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(0,0,0,0.2)',
              }}
            >
              {/* Accent glow strip */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{
                  background: toast.type === 'success'
                    ? 'linear-gradient(180deg, #34D399, #10B981)'
                    : 'linear-gradient(180deg, #F87171, #EF4444)',
                }}
              />

              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: toast.type === 'success'
                    ? 'rgba(52,211,153,0.12)'
                    : 'rgba(248,113,113,0.12)',
                  color: toast.type === 'success' ? '#34D399' : '#F87171',
                }}
              >
                {toast.type === 'success' ? (
                  <HiCheckCircle className="w-6 h-6" />
                ) : (
                  <HiXCircle className="w-6 h-6" />
                )}
              </div>

              {/* Message */}
              <p className="text-[15px] font-semibold text-[#F8FAFC] leading-snug font-[family-name:var(--font-body)]">
                {toast.message}
              </p>

              {/* Close button */}
              <button
                onClick={() => setToast(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center text-[#8B93A8] hover:text-white hover:bg-white/5 transition-all duration-200"
                aria-label="Dismiss notification"
              >
                <HiX className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Contact
