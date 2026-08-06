import { motion } from 'framer-motion'
import { 
  SiSupabase, SiPostgresql 
} from 'react-icons/si'
import { 
  HiOutlineShieldCheck, HiOutlineDatabase, HiOutlineLockClosed, 
  HiOutlineFolder, HiOutlineCode, HiOutlineArrowRight,
  HiOutlineUserCircle
} from 'react-icons/hi'

const BackendInfrastructure = () => {
  const features = [
    {
      icon: HiOutlineShieldCheck,
      title: 'Authentication',
      description: 'Secure user authentication with Supabase Auth, supporting email/password and social logins with JWT tokens.',
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      icon: HiOutlineDatabase,
      title: 'PostgreSQL Database',
      description: 'Full PostgreSQL database with powerful querying, indexing, and real-time data synchronization.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: HiOutlineLockClosed,
      title: 'Row Level Security (RLS)',
      description: 'Granular access control with PostgreSQL RLS policies ensuring data isolation and security.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: HiOutlineFolder,
      title: 'File Storage',
      description: 'Secure file storage for resumes, documents, and media assets with CDN integration.',
      gradient: 'from-amber-500 to-orange-500',
    },
{
      icon: HiOutlineCode,
      title: 'REST API',
      description: 'Auto-generated RESTful APIs with TypeScript SDK, real-time subscriptions, and edge functions.',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: HiOutlineArrowRight,
      title: 'Real-time Database',
      description: 'Real-time data synchronization using WebSockets for live updates and collaborative features.',
      gradient: 'from-rose-500 to-red-500',
    },
    {
      icon: HiOutlineUserCircle,
      title: 'Secure User Management',
      description: 'Complete user management with email verification, password reset, and profile management.',
      gradient: 'from-cyan-500 to-blue-500',
    },
  ]

  return (
<section id="infrastructure" className="section-padding relative">
      <div className="global-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-indigo-400 tracking-[0.2em] uppercase font-[family-name:var(--font-body)]">
            Backend Infrastructure
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-heading)] mt-4 text-white">
            Powered by <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">Supabase</span>
          </h2>
          <p className="text-[#94A3B8] mt-4 max-w-2xl mx-auto">
            Enterprise-grade backend infrastructure with authentication, database, storage, and real-time capabilities
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-5" />
        </motion.div>

        {/* Supabase Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border border-emerald-500/20 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <SiSupabase className="w-8 h-8 text-[#3ECF8E]" />
              <SiPostgresql className="w-6 h-6 text-[#4169E1]" />
            </div>
            <h3 className="text-lg font-semibold text-[#F8FAFC]">
              Why Supabase?
            </h3>
            <p className="text-sm text-[#94A3B8] mt-1">
              Supabase provides a complete backend solution with PostgreSQL, authentication, real-time capabilities, 
              and file storage - all with an open-source Firebase-like experience. It powers the entire backend 
              infrastructure of the AI Recruitment Platform.
            </p>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative p-6 rounded-2xl bg-[#111827] border border-white/[0.06] hover:border-indigo-500/20 transition-all duration-300 h-full">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2 font-[family-name:var(--font-heading)]">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BackendInfrastructure

