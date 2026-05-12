import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane } from "react-icons/fa";

const socials = [
  { Icon: FaEnvelope, label: "bhavadharinisaravanan2006@gmail.com", href: "mailto:bhavadharinisaravanan2006@gmail.com", color: "#ec4899" },
  { Icon: FaLinkedin, label: "linkedin.com/in/bhavadharini-saravanan", href: "https://www.linkedin.com/in/bhavadharini-saravanan-3533382a0", color: "#6366f1" },
  { Icon: FaGithub, label: "github.com/Bhavadharinisaravanan", href: "https://github.com/Bhavadharinisaravanan", color: "#a855f7" },
];

const inputStyle = {
  fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#f0f4ff",
  width: "100%", padding: "14px 18px", borderRadius: 12,
  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
  outline: "none", boxSizing: "border-box", transition: "all 0.25s",
};

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const formRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setName(""); setEmail(""); setMessage("");
    if (formRef.current) formRef.current.reset();
  }

  return (
    <section id="contact" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 72 }}>
          <span className="section-label">// contact</span>
          <h2 className="section-heading" style={{ marginBottom: 20 }}>Let's Build Something</h2>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#475569", maxWidth: 480, margin: "0 auto" }}>
            Open to internships, full-time roles, and exciting collaborations. Let's connect.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, maxWidth: 900, margin: "0 auto" }}>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <form ref={formRef} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <input type="text" placeholder="Your Name" required maxLength={60}
                value={name} onChange={e => setName(e.target.value)} style={inputStyle}
                onFocus={e => { e.target.style.borderColor = "rgba(99,102,241,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.08)"; }}
                onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }} />
              <input type="email" placeholder="Your Email" required maxLength={80}
                value={email} onChange={e => setEmail(e.target.value)} style={inputStyle}
                onFocus={e => { e.target.style.borderColor = "rgba(99,102,241,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.08)"; }}
                onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }} />
              <textarea placeholder="Your Message" required maxLength={1200} rows={5}
                value={message} onChange={e => setMessage(e.target.value)}
                style={{ ...inputStyle, resize: "none" }}
                onFocus={e => { e.target.style.borderColor = "rgba(99,102,241,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.08)"; }}
                onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }} />
              <motion.button type="submit" disabled={sent}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  fontFamily: "'Inter',sans-serif", fontSize: 15, fontWeight: 600, color: "#fff",
                  padding: "15px", borderRadius: 12, border: "none", cursor: "pointer",
                  background: sent ? "rgba(16,185,129,0.6)" : "linear-gradient(135deg, #6366f1, #a855f7)",
                  boxShadow: sent ? "0 0 30px rgba(16,185,129,0.3)" : "0 0 30px rgba(99,102,241,0.35)",
                  transition: "all 0.3s",
                }}>
                {sent ? "✓ Message Sent!" : <><FaPaperPlane size={13} /> Send Message</>}
              </motion.button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#475569", lineHeight: 1.8, marginBottom: 8 }}>
              Whether you have a project in mind, a role to discuss, or just want to say hi — my inbox is always open.
            </p>
            {socials.map(({ Icon, label, href, color }) => (
              <motion.a key={href} href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "16px 20px",
                  borderRadius: 14, textDecoration: "none", transition: "all 0.25s",
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}40`; e.currentTarget.style.background = `${color}08`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: `${color}15`, border: `1px solid ${color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color, flexShrink: 0,
                }}><Icon size={15} /></div>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 500, color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
