import { motion } from "motion/react";

export default function PixelCard({ children, index = 0, className = "" }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
        x: -2,
        transition: { duration: 0.14 },
      }}
      whileTap={{
        y: 1,
        x: 1,
        transition: { duration: 0.08 },
      }}
      className={`border-2 border-zinc-950 bg-white shadow-[4px_4px_0px_#18181b] ${className}`}
    >
      {children}
    </motion.article>
  );
}