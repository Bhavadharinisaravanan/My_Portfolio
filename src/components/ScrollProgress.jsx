import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div style={{
      position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 200,
      background: "linear-gradient(90deg, #6366f1, #a855f7, #06b6d4)",
      transformOrigin: "left",
      scaleX,
    }} />
  );
}
