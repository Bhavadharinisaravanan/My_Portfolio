import { motion } from "framer-motion";

const certs = [
  { title: "CCNA", issuer: "Cisco", icon: "🌐", color: "#06b6d4" },
  { title: "ServiceNow System Administrator", issuer: "ServiceNow", icon: "⚙️", color: "#6366f1" },
  { title: "Infosys Pragati Cohort 5.0", issuer: "Infosys", icon: "🚀", color: "#a855f7" },
  { title: "Software Conceptual Design", issuer: "NPTEL", icon: "📐", color: "#10b981" },
  { title: "Cloud Developer", issuer: "Infosys Springboard", icon: "☁️", color: "#f59e0b" },
  { title: "React.js Development", issuer: "Online Certification", icon: "⚛️", color: "#06b6d4" },
  { title: "Soft Skill Development", issuer: "Certification", icon: "🤝", color: "#ec4899" },
  { title: "Application Development", issuer: "Certification", icon: "📱", color: "#6366f1" },
];

export default function Certifications() {
  return (
    <section id="certifications" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 72 }}>
          <span className="section-label">// certifications</span>
          <h2 className="section-heading" style={{ marginBottom: 20 }}>Credentials & Learning</h2>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#475569", maxWidth: 480, margin: "0 auto" }}>
            Continuously upskilling across cloud, development, and professional domains.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {certs.map((cert, i) => (
            <motion.div key={i} className="cert-card"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -6 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: `${cert.color}15`, border: `1px solid ${cert.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, marginBottom: 14,
              }}>{cert.icon}</div>
              <h4 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 700, color: "#f0f4ff", marginBottom: 6, lineHeight: 1.3 }}>{cert.title}</h4>
              <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: cert.color, letterSpacing: "0.05em" }}>{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
