"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export function ScrollProgressBeam() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: prefersReduced ? 0 : scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-gold via-gold-bright to-gold"
    />
  );
}

export function SectionReveal({
  children,
  className = "",
  dimExit = true,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const y = useTransform(
    smooth,
    [0, 0.18, 0.82, 1],
    dimExit ? [44, 0, 0, -28] : [44, 0, 0, 0]
  );
  const scale = useTransform(
    smooth,
    [0, 0.18, 0.82, 1],
    dimExit ? [0.96, 1, 1, 0.975] : [0.96, 1, 1, 1]
  );
  const opacity = useTransform(
    smooth,
    [0, 0.16, 0.84, 1],
    dimExit ? [0.1, 1, 1, 0.25] : [0.1, 1, 1, 1]
  );

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={prefersReduced ? undefined : { y, scale, opacity }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function StaggerBlock({
  children,
  delay = 0,
  y = 22,
  className = "",
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: "some" }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration: 0.55, delay, ease: EASE }
      }
    >
      {children}
    </motion.div>
  );
}

export function KineticHeading({ as = "h2", children, className = "" }) {
  const prefersReduced = useReducedMotion();
  const Tag = as;
  const words =
    typeof children === "string" ? children.split(" ") : [children];

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${typeof word === "string" ? word : "node"}-${i}`}
          className={`inline-block ${i < words.length - 1 ? "mr-[0.26em]" : ""}`}
          initial={
            prefersReduced
              ? false
              : { y: 26, opacity: 0.001, filter: "blur(6px)" }
          }
          whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: false, amount: "some" }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.55, delay: i * 0.06, ease: EASE }
          }
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

function LitWord({
  word,
  progress,
  start,
  end,
  prefersReduced,
  isLast,
  baseOpacity,
}) {
  const opacity = useTransform(progress, [start, end], [baseOpacity, 1]);

  return (
    <motion.span
      style={prefersReduced ? { opacity: 1 } : { opacity }}
      className={`inline-block ${isLast ? "" : "mr-[0.26em]"}`}
    >
      {word}
    </motion.span>
  );
}

export function ScrollLitText({
  text,
  className = "",
  baseOpacity = 0.22,
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "end 52%"],
  });

  return (
    <p ref={containerRef} className={`relative ${className}`}>
      {words.map((word, i) => (
        <LitWord
          key={`${word}-${i}`}
          word={word}
          progress={scrollYProgress}
          start={i / words.length}
          end={(i + 1) / words.length}
          prefersReduced={Boolean(prefersReduced)}
          isLast={i === words.length - 1}
          baseOpacity={baseOpacity}
        />
      ))}
    </p>
  );
}
