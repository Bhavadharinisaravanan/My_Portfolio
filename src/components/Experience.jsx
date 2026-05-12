import { motion } from "framer-motion";

const experience = [
  {
    company: "MIST Software Solutions",
    role: "Full Stack Development Intern",
    location: "Coimbatore",
    period: "Jun 2025 – Jul 2025",
    project: "Bright Interiors",
    type: "Internship",
    color: "#6366f1",
    achievements: [
      "Built scalable microservices architecture using Golang and Python",
      "Improved backend API response time by 40% through optimization",
      "Designed and implemented RESTful APIs consumed by React frontend",
      "Worked in Agile sprints with daily standups and sprint reviews",
      "Contributed to CI/CD pipelines for automated deployment workflows",
    ],
    tech: ["Golang", "Python", "React", "Firebase", "REST APIs", "CI/CD"],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 72 }}>
          <span className="section-label">// experience</span>
          <h2 className="section-heading" style={{ marginBottom: 20 }}>Work Experience</h2>
        </motion.div>

        <div style={{ maxWidth: 780, margin: "0 auto", position: "relative", paddingLeft: 48 }}>
          <div className="timeline-line" />

          {experience.map((exp, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{ position: "relative", marginBottom: 32 }}>

              {/* Timeline dot */}
              <div style={{
                position: "absolute", left: -36, top: 28,
                width: 14, height: 14, borderRadius: "50%",
                background: exp.color, boxShadow: `0 0 16px ${exp.color}80`,
                border: "2px solid #020408",
              }} />

              <div style={{
                borderRadius: 20, padding: 32,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                transition: "all 0.3s", position: "relative", overflow: "hidden",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${exp.color}40`; e.currentTarget.style.boxShadow = `0 8px 40px ${exp.color}12`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.boxShadow = "none"; }}>

                {/* Top accent */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${exp.color}, transparent)` }} />

                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                      <span style={{
                        fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 500,
                        color: exp.color, padding: "3px 10px", borderRadius: 999,
                        background: `${exp.color}15`, border: `1px solid ${exp.color}30`,
                        letterSpacing: "0.1em", textTransform: "uppercase",
                      }}>{exp.type}</span>
                    </div>
                    <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: "#f0f4ff", marginBottom: 4 }}>{exp.role}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 600, color: exp.color }}>{exp.company}</span>
                      <span style={{ color: "#1e293b" }}>·</span>
                      <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#475569" }}>{exp.location}</span>
                    </div>
                  </div>
                  <span style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#475569",
                    padding: "6px 14px", borderRadius: 999,
                    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                    whiteSpace: "nowrap",
                  }}>{exp.period}</span>
                </div>

                {/* Project */}
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20,
                  padding: "8px 16px", borderRadius: 10,
                  background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.15)",
                }}>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#475569", textTransform: "uppercase", letterSpacing: "0.1em" }}>Project</span>
                  <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 600, color: "#6366f1" }}>{exp.project}</span>
                </div>

                {/* Achievements */}
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: 10 }}>
                  {exp.achievements.map((a, j) => (
                    <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <span style={{
                        width: 5, height: 5, borderRadius: "50%",
                        background: exp.color, marginTop: 8, flexShrink: 0,
                        boxShadow: `0 0 6px ${exp.color}`,
                      }} />
                      <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#94a3b8", lineHeight: 1.7 }}>{a}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {exp.tech.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
