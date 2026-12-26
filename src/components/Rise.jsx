"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function Rise({ children, delay = 0, className = "" }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
