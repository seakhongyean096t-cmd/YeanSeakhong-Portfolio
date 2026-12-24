import { motion } from "framer-motion";

// Fades content in once when it scrolls into view. Framer Motion handles the animation.
export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div className={className}
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay }}>
      {children}
    </motion.div>
  );
}
