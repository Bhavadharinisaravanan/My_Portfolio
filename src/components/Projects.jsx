import { motion } from "framer-motion";
import projects from "../data/projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 72 }}>
          <span className="section-label">// projects</span>
          <h2 className="section-heading" style={{ marginBottom: 20 }}>Featured Work</h2>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#475569", maxWidth: 480, margin: "0 auto" }}>
            From hackathon wins to production internship projects — here's what I've built.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
          {projects.map((proj, i) => (
            <motion.div key={proj.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                borderRadius: 20, padding: 28, display: "flex", flexDirection: "column",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                transition: "all 0.35s", position: "relative", overflow: "hidden",
              }}
              whileHover={{ y: -8, borderColor: `${proj.color}40`, boxShadow: `0 20px 60px ${proj.color}15` }}>

              {/* Top accent */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${proj.color}, transparent)` }} />

              {/* Glow bg */}
              <div style={{
                position: "absolute", top: -40, right: -40, width: 120, height: 120, borderRadius: "50%",
                background: `radial-gradient(circle, ${proj.color}15 0%, transparent 70%)`,
                pointerEvents: "none",
              }} />

              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: `${proj.color}15`, border: `1px solid ${proj.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                }}>{proj.icon}</div>
                {proj.badge && (
                  <span style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 600,
                    color: proj.color, padding: "4px 10px", borderRadius: 999,
                    background: `${proj.color}15`, border: `1px solid ${proj.color}30`,
                    letterSpacing: "0.05em",
                  }}>{proj.badge}</span>
                )}
              </div>

              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: "#f0f4ff", marginBottom: 4, lineHeight: 1.2 }}>{proj.title}</h3>
              <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: proj.color, marginBottom: 14, letterSpacing: "0.05em" }}>{proj.subtitle}</p>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#475569", lineHeight: 1.75, flex: 1, marginBottom: 20 }}>{proj.description}</p>

              {/* Tech */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                {proj.tech.map(t => (
                  <span key={t} style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 11, fontWeight: 500,
                    color: "#475569", padding: "3px 10px", borderRadius: 999,
                    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                  }}>{t}</span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: "flex", gap: 12, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <a href={proj.github} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 500, color: "#475569", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#f0f4ff"}
                  onMouseLeave={e => e.currentTarget.style.color = "#475569"}>
                  <FaGithub size={14} /> GitHub
                </a>
                {proj.demo && (
                  <a href={proj.demo} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 500, color: "#475569", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = proj.color}
                    onMouseLeave={e => e.currentTarget.style.color = "#475569"}>
                    <FaExternalLinkAlt size={12} /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
