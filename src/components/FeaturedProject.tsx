import { motion } from 'framer-motion'
import { 
  SiReact, SiNodedotjs, SiExpress, SiPython, SiSupabase, 
  SiPostgresql, SiTensorflow 
} from 'react-icons/si'
import { HiOutlineShieldCheck, HiOutlineCloudUpload, HiOutlineDocumentText, HiOutlineChartBar, HiOutlineBriefcase, HiOutlineUserGroup, HiOutlineLightBulb, HiOutlineDeviceTablet } from 'react-icons/hi'

const FeaturedProject = () => {
  const techStack = [
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'Express', icon: SiExpress, color: '#000000' },
    { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    { name: 'Python', icon: SiPython, color: '#3776AB' },
    { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
  ]

  const features = [
    { icon: HiOutlineShieldCheck, text: 'Secure user authentication using Supabase Auth' },
    { icon: HiOutlineCloudUpload, text: 'Resume upload and management' },
    { icon: HiOutlineChartBar, text: 'ATS resume scoring' },
    { icon: HiOutlineDocumentText, text: 'AI-powered resume analysis' },
    { icon: HiOutlineBriefcase, text: 'Job recommendation system' },
    { icon: HiOutlineUserGroup, text: 'Recruiter & Candidate dashboards' },
    { icon: HiOutlineLightBulb, text: 'Interview question generation' },
    { icon: HiOutlineDeviceTablet, text: 'Responsive modern UI' },
  ]

  return (
    <section id="featured" className="section-padding relative bg-[#0B1120]/30">
      <div className="global-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-indigo-400 tracking-[0.2em] uppercase font-[family-name:var(--font-body)]">
            Featured Project
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-heading)] mt-4 text-white">
            AI-Powered Smart <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">Recruitment System</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-5" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Project Overview */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-[#111827] border border-white/[0.06]">
              <h3 className="text-xl font-bold text-[#F8FAFC] mb-4">Project Overview</h3>
              <p className="text-[#94A3B8] leading-relaxed mb-6">
                An intelligent recruitment platform that leverages AI and machine learning to streamline 
                the hiring process. Features include secure authentication, resume parsing, ATS scoring, 
                job matching algorithms, and automated interview question generation.
              </p>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-[#94A3B8] mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                    >
                      <tech.icon className="w-3.5 h-3.5" style={{ color: tech.color }} />
                      <span className="text-xs font-medium text-[#94A3B8]">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Auth note */}
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <SiSupabase className="w-5 h-5 text-[#3ECF8E]" />
                <span className="text-sm text-indigo-400 font-medium">
                  Secured with Supabase Authentication & JWT
                </span>
              </div>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-[#111827] border border-white/[0.06] h-full">
              <h3 className="text-xl font-bold text-[#F8FAFC] mb-4">Features</h3>
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.text}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                      <feature.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm text-[#94A3B8] group-hover:text-[#F8FAFC] transition-colors">
                      {feature.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProject

