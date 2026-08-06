import { motion } from 'framer-motion'
import { HiCalendar } from 'react-icons/hi'

const education = [
  {
    degree: "B.Tech in Computer Science & Engineering (AI & ML)",
    school: "Takshashila University",
    period: "2023 - 2027",
    score: "7.8",
    scoreLabel: "Current CGPA",
    scoreUnit: "",
    icon: "🎓",
    description:
      "Currently pursuing Bachelor of Technology in Artificial Intelligence & Machine Learning with coursework in Deep Learning, Machine Learning, Computer Vision, NLP, Data Science, Full Stack Development, Cloud Computing, and Software Engineering.",
    tags: [
      "AI & ML",
      "Deep Learning",
      "Computer Vision",
      "Machine Learning",
      "Current Student",
    ],
  },
  {
    degree: "Higher Secondary Education",
    school: "Narayana Junior College",
    period: "2021 - 2023",
    score: "63.3",
    scoreLabel: "Intermediate %",
    scoreUnit: "%",
    icon: "📚",
    description:
      "Completed Intermediate education with MPC (Mathematics, Physics, Chemistry), building a strong analytical and mathematical foundation.",
    tags: ["Intermediate", "MPC", "Mathematics", "Physics", "Chemistry"],
  },
  {
    degree: "Secondary School Education",
    school: "Blue Bless English Medium High School",
    period: "Completed: 2021",
    score: "10.0",
    scoreLabel: "SSC CGPA",
    scoreUnit: "",
    icon: "🏫",
    description:
      "Completed SSC with distinction while developing strong fundamentals in mathematics, science, communication, and problem solving.",
    tags: ["SSC", "Academic Excellence", "10.0 CGPA", "English Medium"],
  },
]

const Education = () => {
  return (
    <section
      id="education"
      className="relative w-full"
style={{
        paddingTop: "120px",
        paddingBottom: "120px",
        background: "linear-gradient(180deg, #070B1A 0%, #0C1124 100%)",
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
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Label with divider lines */}
          <div className="flex items-center justify-center gap-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#8B5CF6]/60" />
            <span
              className="text-[18px] font-semibold text-[#8B5CF6] uppercase tracking-[0.5em]"
              style={{
                fontFamily: "Poppins, sans-serif",
                textShadow: "0 0 30px rgba(139,92,246,0.4)",
              }}
            >
              Education
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#8B5CF6]/60" />
          </div>

          {/* Main Heading */}
          <h2
            className="font-[family-name:var(--font-heading)] font-extrabold leading-[1.1] tracking-tight text-white mt-[20px]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', marginBottom: '16px' }}
          >
            Academic{" "}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#5B8CFF] bg-clip-text text-transparent">
              Background
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className="text-[#64748B] leading-[1.7] mx-auto text-center"
            style={{
              maxWidth: "560px",
              marginLeft: "auto",
              marginRight: "auto",
              marginBottom: "64px",
              fontFamily: "Inter, sans-serif",
              fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
            }}
          >
            My educational journey in Artificial Intelligence, Machine Learning, and Computer Science.
          </p>
        </motion.div>

        {/* ===== Education Timeline ===== */}
        <div className="relative mx-auto" style={{ maxWidth: "1150px", paddingTop: "100px" }}>
          {/* Timeline vertical line */}
          <div
            className="absolute top-[100px] bottom-0 rounded-full"
            style={{
              left: "60px",
              width: "3px",
              background: "linear-gradient(180deg, rgba(139,92,246,0.5), rgba(91,140,255,0.5))",
              boxShadow: "0 0 15px rgba(139,92,246,0.15)",
            }}
          />

          <div className="flex flex-col" style={{ gap: "60px" }}>
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group w-full"
                style={{ minHeight: "240px" }}
              >
                <div
                  className="relative w-full min-h-full rounded-[30px] flex items-center transition-all duration-400 group-hover:-translate-y-[10px]"
                  style={{
                    background: "rgba(18,24,45,0.82)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(135,110,255,0.15)",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
                    padding: "28px 32px",
                  }}
                >
                  {/* Hover glow overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[30px]"
                    style={{ background: "radial-gradient(ellipse at center, rgba(139,92,246,0.06), transparent 60%)" }}
                  />

                  {/* Hover border glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[30px]"
                    style={{
                      border: "1px solid rgba(139,92,246,0.4)",
                      boxShadow: "0 0 60px rgba(139,92,246,0.25)",
                    }}
                  />

                  {/* ===== LEFT COLUMN: Timeline Node + Icon ===== */}
                  <div className="relative z-10 shrink-0 flex flex-col items-center justify-center" style={{ width: "120px" }}>
                    {/* Timeline node on the line */}
                    <div
                      className="absolute w-[22px] h-[22px] rounded-full z-20"
                      style={{
                        top: "50%",
                        left: "-41px",
                        marginTop: "-11px",
                        background: "rgba(139,92,246,0.15)",
                        border: "2px solid rgba(139,92,246,0.6)",
                        boxShadow: "0 0 15px rgba(139,92,246,0.3)",
                      }}
                    >
                      <div
                        className="absolute w-[8px] h-[8px] rounded-full"
                        style={{
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          background: "#FFFFFF",
                        }}
                      />
                    </div>

                    {/* Icon */}
                    <div
                      className="w-[90px] h-[90px] rounded-[24px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300"
                      style={{
                        background: "linear-gradient(135deg, rgba(139,92,246,0.25), rgba(91,140,255,0.15))",
                        boxShadow: "0 0 30px rgba(139,92,246,0.15)",
                      }}
                    >
                      <div
                        className="w-[76px] h-[76px] rounded-[20px] flex items-center justify-center"
                        style={{
                          background: "linear-gradient(135deg, #8B5CF6, #6366F1)",
                          boxShadow: "0 0 20px rgba(139,92,246,0.3)",
                        }}
                      >
                        <span className="text-[24px]">{edu.icon}</span>
                      </div>
                    </div>
                  </div>

                  {/* ===== CENTER COLUMN: Details ===== */}
                  <div className="relative z-10 flex-1 min-w-0 px-[32px] flex flex-col justify-center">
                    {/* Degree Title */}
                    <h3
                      className="font-[family-name:var(--font-heading)] font-bold text-white leading-tight"
                      style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', marginBottom: '5px' }}
                    >
                      {edu.degree}
                    </h3>

                    {/* Institution */}
                    <p
                      className="font-semibold"
                      style={{
                        fontSize: "14px",
                        color: "#8B5CF6",
                        marginBottom: "8px",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {edu.school}
                    </p>

                    {/* Period */}
                    <div className="flex items-center gap-1.5 mb-[8px]">
                      <HiCalendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
                      <span
                        style={{
                          fontSize: "12.5px",
                          color: "#64748B",
                          fontFamily: "Inter, sans-serif",
                          fontWeight: 500,
                        }}
                      >
                        {edu.period}
                      </span>
                    </div>

                    {/* Description */}
                    <p
                      className="leading-relaxed mb-[8px]"
                      style={{
                        fontSize: "13px",
                        color: "#64748B",
                        fontFamily: "Inter, sans-serif",
                        lineHeight: 1.65,
                      }}
                    >
                      {edu.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap items-center" style={{ gap: "12px" }}>
                      {edu.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full font-semibold"
                          style={{
                            padding: "5px 14px",
                            fontSize: "11px",
                            background: "rgba(140,100,255,0.08)",
                            border: "1px solid rgba(150,120,255,0.18)",
                            color: "#A78BFA",
                            fontFamily: "Inter, sans-serif",
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ===== RIGHT COLUMN: Floating Score Card ===== */}
                  <div className="relative z-10 shrink-0 flex flex-col items-center justify-center">
                    <div
                      className="flex flex-col items-center justify-center rounded-[24px]"
                      style={{
                        width: "180px",
                        height: "180px",
                        background: "rgba(18,24,45,0.6)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        border: "1px solid rgba(139,92,246,0.25)",
                        boxShadow: "0 0 30px rgba(139,92,246,0.12)",
                      }}
                    >
                      {/* Score Number */}
                      <span className="font-[family-name:var(--font-heading)] font-extrabold leading-none text-[56px] bg-gradient-to-r from-[#8B5CF6] to-[#5B8CFF] bg-clip-text text-transparent inline-block">
                        {edu.score}{edu.scoreUnit}
                      </span>

                      {/* Label */}
                      <span
                        className="text-center mt-[6px]"
                        style={{
                          fontSize: "16px",
                          color: "#A8B0C5",
                          fontFamily: "Inter, sans-serif",
                          fontWeight: 500,
                        }}
                      >
                        {edu.scoreLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
