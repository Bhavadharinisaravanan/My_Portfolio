import { motion, useMotionValue, useSpring } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaArrowRight } from "react-icons/fa";
import { useEffect, useRef } from "react";

const PARTICLES = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.5,
  dur: Math.random() * 8 + 4,
  delay: Math.random() * 4,
}));

const TECH_ICONS = [
  { icon: "⚛️", label: "React", x: "8%", y: "20%" },
  { icon: "🐍", label: "Python", x: "88%", y: "15%" },
  { icon: "☕", label: "Java", x: "5%", y: "70%" },
  { icon: "🐳", label: "Docker", x: "90%", y: "65%" },
  { icon: "☁️", label: "AWS", x: "15%", y: "45%" },
  { icon: "🔥", label: "Firebase", x: "82%", y: "40%" },
];

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let w = canvas.width = canvas.offsetWidth;
    let h = canvas.height = canvas.offsetHeight;

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);

    const dots = PARTICLES.map(p => ({
      x: (p.x / 100) * w,
      y: (p.y / 100) * h,
      r: p.size,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,102,241,${d.opacity})`;
        ctx.fill();
      });
      // draw lines between close dots
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(99,102,241,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section id="home" style={{
      minHeight: "100vh", position: "relative", display: "flex",
      flexDirection: "column", justifyContent: "center", alignItems: "center",
      textAlign: "center", padding: "100px 24px 80px", overflow: "hidden",
    }}>
      {/* Canvas particles */}
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />

      {/* Radial glow */}
      <div style={{
        position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: "60%", left: "30%",
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Floating tech icons */}
      {TECH_ICONS.map((t, i) => (
        <motion.div key={t.label}
          animate={{ y: [0, -12, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          style={{
            position: "absolute", left: t.x, top: t.y,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            pointerEvents: "none",
          }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: "rgba(99,102,241,0.08)",
            border: "1px solid rgba(99,102,241,0.2)",
            backdropFilter: "blur(10px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20,
          }}>{t.icon}</div>
          <span style={{ fontSize: 9, color: "rgba(148,163,184,0.5)", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.1em" }}>{t.label}</span>
        </motion.div>
      ))}

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: 800 }}>

        {/* Status badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          style={{ marginBottom: 28 }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontFamily: "'JetBrains Mono',monospace", fontSize: 11, fontWeight: 500,
            letterSpacing: "0.12em", textTransform: "uppercase",
            color: "#10b981", padding: "7px 18px", borderRadius: 999,
            background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px #10b981", display: "inline-block" }} />
            Available for opportunities
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.05em",
            color: "#f0f4ff", marginBottom: 24,
          }}>
          Hi, I'm{" "}
          <span style={{
            background: "linear-gradient(90deg, #6366f1, #a855f7, #06b6d4)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>Bhavadharini</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
          style={{
            fontFamily: "'Inter',sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            color: "#475569", marginBottom: 16, minHeight: 36,
          }}>
          I'm a{" "}
          <TypeAnimation
            sequence={["Full Stack Developer", 2200, "AI Enthusiast", 2200, "Cloud Learner", 2200, "Problem Solver", 2200]}
            wrapper="span" speed={55} repeat={Infinity}
            style={{ color: "#6366f1", fontWeight: 700 }}
          />
        </motion.div>

        {/* Sub */}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}
          style={{
            fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#475569",
            maxWidth: 520, margin: "0 auto 44px", lineHeight: 1.8,
          }}>
          B.Tech IT @ SKCET · CGPA 8.5 · Building scalable apps and AI-powered solutions from Udumalpet, Tamil Nadu.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
          style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: 48 }}>
          <a href="#projects" className="btn-primary">
            View Projects <FaArrowRight size={12} />
          </a>
          <a href="/Bhavadharini_Resume_new_ (1).pdf" download="Bhavadharini_Resume" className="btn-outline">
            <FaDownload size={12} /> Download Resume
          </a>
          <a href="#contact" className="btn-outline">
            <FaEnvelope size={12} /> Contact Me
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.7 }}
          style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          {[
            { href: "https://github.com/Bhavadharinisaravanan", icon: <FaGithub size={17} />, label: "GitHub" },
            { href: "https://www.linkedin.com/in/bhavadharini-saravanan-3533382a0", icon: <FaLinkedin size={17} />, label: "LinkedIn" },
            { href: "mailto:bhavadharinisaravanan2006@gmail.com", icon: <FaEnvelope size={17} />, label: "Email" },
          ].map(s => (
            <a key={s.href} href={s.href} target={s.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer"
              title={s.label}
              style={{
                width: 42, height: 42, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#475569", background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                textDecoration: "none", transition: "all 0.25s",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "#6366f1"; e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)"; e.currentTarget.style.background = "rgba(99,102,241,0.08)"; e.currentTarget.style.boxShadow = "0 0 20px rgba(99,102,241,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#475569"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.boxShadow = "none"; }}>
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
        style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "#1e293b" }}>
        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase" }}>scroll</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
      </motion.div>
    </section>
  );
}
