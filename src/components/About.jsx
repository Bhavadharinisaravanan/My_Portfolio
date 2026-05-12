import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "3+", label: "Hackathons", icon: "🏆" },
  { value: "5+", label: "Projects Built", icon: "🚀" },
  { value: "8+", label: "Certifications", icon: "📜" },
  { value: "10+", label: "Technologies", icon: "⚡" },
];

const traits = [
  { icon: "🧠", title: "AI & Full Stack", desc: "Building intelligent, scalable applications that bridge beautiful UI with powerful backends." },
  { icon: "☁️", title: "Cloud Native", desc: "Experienced with AWS, Docker, and CI/CD pipelines for production-grade deployments." },
  { icon: "📊", title: "Data Driven", desc: "Turning raw data into actionable insights using Python, Pandas, and Power BI." },
  { icon: "🤝", title: "Agile Mindset", desc: "Collaborative team player with hackathon experience and Agile development workflows." },
];

function StatCard({ stat, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      style={{
        borderRadius: 20, padding: "28px 20px", textAlign: "center",
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
        position: "relative", overflow: "hidden", transition: "all 0.3s",
      }}
      whileHover={{ y: -6, borderColor: "rgba(99,102,241,0.3)", boxShadow: "0 12px 40px rgba(99,102,241,0.12)" }}>
      <div style={{ fontSize: 28, marginBottom: 8 }}>{stat.icon}</div>
      <div style={{
        fontFamily: "'Space Grotesk',sans-serif", fontSize: 42, fontWeight: 800,
        background: "linear-gradient(90deg, #6366f1, #06b6d4)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        lineHeight: 1, marginBottom: 6,
      }}>{stat.value}</div>
      <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#475569", fontWeight: 500 }}>{stat.label}</div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 72 }}>
          <span className="section-label">// about me</span>
          <h2 className="section-heading" style={{ marginBottom: 20 }}>The Person Behind the Code</h2>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#475569", maxWidth: 560, margin: "0 auto", lineHeight: 1.8 }}>
            Passionate about building scalable applications and AI-powered solutions that make a real difference.
          </p>
        </motion.div>

        {/* Main grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, marginBottom: 72, alignItems: "start" }}>

          {/* Left — bio */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              marginBottom: 24, padding: "8px 16px", borderRadius: 12,
              background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.15)",
            }}>
              <span style={{ fontSize: 20 }}>🎓</span>
              <div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 600, color: "#f0f4ff" }}>Sri Krishna College of Engineering</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#6366f1" }}>B.Tech IT · CGPA 8.5/10</div>
              </div>
            </div>

            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#94a3b8", lineHeight: 1.85, marginBottom: 20 }}>
              I'm <span style={{ color: "#f0f4ff", fontWeight: 600 }}>Bhavadharini S</span>, a Full Stack Developer and AI enthusiast from Udumalpet, Tamil Nadu. I specialize in building end-to-end web applications with a strong focus on performance and user experience.
            </p>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#475569", lineHeight: 1.85, marginBottom: 32 }}>
              From winning hackathons to building production-grade microservices during my internship, I thrive in fast-paced, collaborative environments. I'm driven by curiosity and a passion for turning complex problems into elegant solutions.
            </p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href="#contact" className="btn-primary" style={{ fontSize: 13, padding: "11px 24px" }}>Get In Touch</a>
              <a href="#projects" className="btn-outline" style={{ fontSize: 13, padding: "10px 24px" }}>See My Work</a>
            </div>
          </motion.div>

          {/* Right — traits */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {traits.map((t, i) => (
              <motion.div key={i} whileHover={{ y: -4 }}
                style={{
                  borderRadius: 16, padding: "20px 16px",
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.25)"; e.currentTarget.style.background = "rgba(99,102,241,0.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{t.icon}</div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 600, color: "#f0f4ff", marginBottom: 6 }}>{t.title}</div>
                <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: "#475569", lineHeight: 1.6 }}>{t.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
          {stats.map((s, i) => <StatCard key={i} stat={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
