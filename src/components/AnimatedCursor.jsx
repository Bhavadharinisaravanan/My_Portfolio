import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AnimatedCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = e => setPos({ x: e.clientX, y: e.clientY });
    const over = e => setHovered(!!e.target.closest("a,button,[role=button]"));
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, []);

  // Only show on non-touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null;

  return (
    <>
      <motion.div
        animate={{ x: pos.x - 4, y: pos.y - 4, scale: hovered ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 800, damping: 40 }}
        style={{
          position: "fixed", width: 8, height: 8, borderRadius: "50%",
          background: "#6366f1", pointerEvents: "none", zIndex: 9999,
          boxShadow: "0 0 10px rgba(99,102,241,0.8)",
        }} />
      <motion.div
        animate={{ x: pos.x - 20, y: pos.y - 20, scale: hovered ? 1.5 : 1, opacity: hovered ? 0.6 : 0.25 }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
        style={{
          position: "fixed", width: 40, height: 40, borderRadius: "50%",
          border: "1px solid rgba(99,102,241,0.5)", pointerEvents: "none", zIndex: 9998,
        }} />
    </>
  );
}
