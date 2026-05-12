import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(99,102,241,0.1)",
      padding: "40px 24px",
      background: "rgba(2,4,8,0.9)",
      backdropFilter: "blur(20px)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20, marginBottom: 28 }}>

          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, fontWeight: 800, color: "#fff",
            }}>B</div>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em" }}>
              <span style={{ color: "#f0f4ff" }}>bhava</span>
              <span style={{ background: "linear-gradient(90deg,#6366f1,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>dharini</span>
              <span style={{ color: "#6366f1" }}>.</span>
            </span>
          </div>

          {/* Socials */}
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { href: "https://github.com/Bhavadharinisaravanan", icon: <FaGithub size={15} /> },
              { href: "https://www.linkedin.com/in/bhavadharini-saravanan-3533382a0", icon: <FaLinkedin size={15} /> },
              { href: "mailto:bhavadharinisaravanan2006@gmail.com", icon: <FaEnvelope size={15} /> },
            ].map((s, i) => (
              <a key={i} href={s.href} target={s.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer"
                style={{
                  width: 36, height: 36, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#475569", background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  textDecoration: "none", transition: "all 0.25s",
                }}
                onMouseEnter={e => { e.currentTarget.style.color = "#6366f1"; e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)"; e.currentTarget.style.background = "rgba(99,102,241,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "#475569"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
                {s.icon}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              fontFamily: "'Inter',sans-serif", fontSize: 12, fontWeight: 500, color: "#475569",
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
              padding: "8px 16px", borderRadius: 999, cursor: "pointer", transition: "all 0.25s",
            }}
            onMouseEnter={e => { e.currentTarget.style.color = "#6366f1"; e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#475569"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}>
            <FaArrowUp size={11} /> Back to top
          </button>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: 20, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#1e293b" }}>
            © {new Date().getFullYear()} Bhavadharini S
          </span>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#1e293b" }}>
            Built with React · Framer Motion · Vite
          </span>
        </div>
      </div>
    </footer>
  );
}
