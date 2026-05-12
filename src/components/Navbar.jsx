import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(2,4,8,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
        borderBottom: scrolled ? "1px solid rgba(99,102,241,0.1)" : "none",
        boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.5)" : "none",
        transition: "all 0.35s",
      }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* Logo */}
        <a href="#home" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 800, color: "#fff",
            boxShadow: "0 0 20px rgba(99,102,241,0.5)",
          }}>B</div>
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 17, fontWeight: 700, letterSpacing: "-0.03em" }}>
            <span style={{ color: "#f0f4ff" }}>bhava</span>
            <span style={{ background: "linear-gradient(90deg,#6366f1,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>dharini</span>
            <span style={{ color: "#6366f1" }}>.</span>
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: 4 }}>
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 500, color: "#475569",
              padding: "7px 14px", borderRadius: 8, textDecoration: "none", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.color = "#f0f4ff"; e.target.style.background = "rgba(99,102,241,0.08)"; }}
              onMouseLeave={e => { e.target.style.color = "#475569"; e.target.style.background = "transparent"; }}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ marginLeft: 8, fontSize: 13, padding: "9px 20px" }}>
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(o => !o)}
          style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", padding: 4 }}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
            {open
              ? <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              : <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            style={{ background: "rgba(2,4,8,0.97)", backdropFilter: "blur(24px)", borderTop: "1px solid rgba(99,102,241,0.1)", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 4, overflow: "hidden" }}>
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                fontFamily: "'Inter',sans-serif", fontSize: 15, fontWeight: 500, color: "#94a3b8",
                padding: "12px 16px", borderRadius: 10, textDecoration: "none", transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.target.style.color = "#f0f4ff"; e.target.style.background = "rgba(99,102,241,0.08)"; }}
                onMouseLeave={e => { e.target.style.color = "#94a3b8"; e.target.style.background = "transparent"; }}>
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary" style={{ marginTop: 8, justifyContent: "center" }}>
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
