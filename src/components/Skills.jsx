import { motion } from "framer-motion";

const allSkills = [
  { name: "React.js", color: "#6366f1" },
  { name: "JavaScript", color: "#6366f1" },
  { name: "HTML5", color: "#6366f1" },
  { name: "CSS3", color: "#6366f1" },
  { name: "Java", color: "#06b6d4" },
  { name: "Spring Boot", color: "#06b6d4" },
  { name: "Python", color: "#06b6d4" },
  { name: "Go", color: "#06b6d4" },
  { name: "REST APIs", color: "#06b6d4" },
  { name: "Microservices", color: "#06b6d4" },
  { name: "MySQL", color: "#10b981" },
  { name: "Firebase", color: "#10b981" },
  { name: "AWS EC2", color: "#a855f7" },
  { name: "AWS S3", color: "#a855f7" },
  { name: "Docker", color: "#a855f7" },
  { name: "CI/CD", color: "#a855f7" },
  { name: "GitHub", color: "#a855f7" },
  { name: "Pandas", color: "#ec4899" },
  { name: "NumPy", color: "#ec4899" },
  { name: "Matplotlib", color: "#ec4899" },
  { name: "Power BI", color: "#ec4899" },
  { name: "Excel Analytics", color: "#ec4899" },
];

// Second row is reversed order
const row2 = [...allSkills].reverse();

function MarqueeStrip({ items, dir }) {
  const doubled = [...items, ...items];
  const duration = items.length * 3;

  return (
    <div style={{ overflow: "hidden", position: "relative", marginBottom: 16 }}>
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: 120, zIndex: 2,
        background: "linear-gradient(90deg, #020408, transparent)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: 120, zIndex: 2,
        background: "linear-gradient(-90deg, #020408, transparent)", pointerEvents: "none",
      }} />

      <motion.div
        animate={{ x: dir === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", gap: 12, width: "max-content" }}>
        {doubled.map((skill, i) => (
          <div key={i}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "10px 22px", borderRadius: 999, whiteSpace: "nowrap",
              background: `${skill.color}0d`, border: `1px solid ${skill.color}25`,
              transition: "all 0.25s", cursor: "default",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = `${skill.color}20`; e.currentTarget.style.borderColor = `${skill.color}60`; e.currentTarget.style.boxShadow = `0 0 16px ${skill.color}30`; }}
            onMouseLeave={e => { e.currentTarget.style.background = `${skill.color}0d`; e.currentTarget.style.borderColor = `${skill.color}25`; e.currentTarget.style.boxShadow = "none"; }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: skill.color, flexShrink: 0 }} />
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 500, color: "#94a3b8" }}>{skill.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "120px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", paddingInline: 24 }}>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 72 }}>
          <span className="section-label">// skills</span>
          <h2 className="section-heading" style={{ marginBottom: 20 }}>Technical Arsenal</h2>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#475569", maxWidth: 480, margin: "0 auto" }}>
            A curated set of tools and technologies I use to build modern, scalable solutions.
          </p>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <MarqueeStrip items={allSkills} dir={1} />
        <MarqueeStrip items={row2} dir={-1} />
      </motion.div>
    </section>
  );
}
