import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "#020408",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24,
      }}>
      <motion.div
        animate={{ scale: [1, 1.1, 1], boxShadow: ["0 0 20px rgba(99,102,241,0.4)", "0 0 60px rgba(99,102,241,0.8)", "0 0 20px rgba(99,102,241,0.4)"] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{
          width: 64, height: 64, borderRadius: 18,
          background: "linear-gradient(135deg, #6366f1, #a855f7)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 800, color: "#fff",
        }}>B</motion.div>
      <div style={{ display: "flex", gap: 6 }}>
        {[0, 1, 2].map(i => (
          <motion.div key={i}
            animate={{ y: [0, -8, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
            style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1" }} />
        ))}
      </div>
    </motion.div>
  );
}
