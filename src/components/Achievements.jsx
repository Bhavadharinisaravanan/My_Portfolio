import { motion } from "framer-motion";

const achievements = [
  {
    title: "1st Place — SAP Hackfest",
    subtitle: "State Hub Round 2025",
    desc: "Won first place with the Artisans Marketplace project featuring AI-powered recommendations and trend insights for connecting artisans with buyers.",
    icon: "🏆",
    color: "#f59e0b",
    grad: "linear-gradient(135deg, #f59e0b, #ec4899)",
    tag: "Winner",
  },
  {
    title: "Top 15 Teams — SIH 2024",
    subtitle: "Smart India Hackathon at SKCET",
    desc: "Reached the semi-finals of Smart India Hackathon 2024 with FarmNect, a contract farming platform connecting farmers and buyers with real-time analytics.",
    icon: "🥇",
    color: "#6366f1",
    grad: "linear-gradient(135deg, #6366f1, #06b6d4)",
    tag: "Semi-Finalist",
  },
  {
    title: "SIH 2025 Participant",
    subtitle: "Smart India Hackathon 2025",
    desc: "Developed MigoHealth — an intelligent dashboard helping migrants access healthcare and government schemes, showcasing real-world social impact.",
    icon: "🚀",
    color: "#10b981",
    grad: "linear-gradient(135deg, #10b981, #06b6d4)",
    tag: "Participant",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 72 }}>
          <span className="section-label">// achievements</span>
          <h2 className="section-heading" style={{ marginBottom: 20 }}>Hackathons & Wins</h2>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#475569", maxWidth: 480, margin: "0 auto" }}>
            Competing, building, and winning under pressure — here's my hackathon journey.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {achievements.map((a, i) => (
            <motion.div key={i} className="achieve-card"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -8 }}>

              {/* Glow bg */}
              <div style={{
                position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%",
                background: `radial-gradient(circle, ${a.color}20 0%, transparent 70%)`,
                pointerEvents: "none",
              }} />

              <div style={{ position: "relative" }}>
                {/* Trophy icon */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <motion.div
                    animate={{ rotate: [0, -5, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                    style={{
                      width: 56, height: 56, borderRadius: 16,
                      background: `${a.color}15`, border: `1px solid ${a.color}30`,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
                    }}>{a.icon}</motion.div>
                  <span style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 600,
                    color: a.color, padding: "4px 12px", borderRadius: 999,
                    background: `${a.color}15`, border: `1px solid ${a.color}30`,
                    letterSpacing: "0.08em", textTransform: "uppercase",
                  }}>{a.tag}</span>
                </div>

                <h3 style={{
                  fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 800,
                  background: a.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text", marginBottom: 6, lineHeight: 1.2,
                }}>{a.title}</h3>
                <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#475569", marginBottom: 16, letterSpacing: "0.05em" }}>{a.subtitle}</p>
                <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#475569", lineHeight: 1.75 }}>{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
