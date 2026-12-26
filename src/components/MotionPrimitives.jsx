"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const VIEWPORT = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -50px 0px",
};

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const EASE_HAIRLINE = [0.22, 1, 0.36, 1];

const motionTags = {
  div: motion.div,
  ol: motion.ol,
  ul: motion.ul,
  dl: motion.dl,
  li: motion.li,
};

export function ScrollProgressThread({ className = "" }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`h-[2px] w-full bg-gradient-to-r from-[#A8761A] via-[#E2B959] to-[#D4A642] origin-left pointer-events-none ${className}`}
    />
  );
}

export function SectionBridge({ className = "", dark = false }) {
  const prefersReducedMotion = useReducedMotion();

  const lineClass = dark
    ? "bg-gradient-to-r from-[#E2B959] via-[#A8761A]/60 to-transparent"
    : "bg-gradient-to-r from-[#E2B959] via-[#A8761A]/65 to-[#12110F]/20";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 z-10 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center">
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.4, ease: EASE_OUT_EXPO }
          }
          className="h-1.5 w-1.5 rotate-45 bg-[#D4A642] shrink-0 -mt-[0.5px]"
        />
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={VIEWPORT}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.75, ease: EASE_HAIRLINE }
          }
          className={`h-px flex-1 origin-left ${lineClass}`}
        />
      </div>
    </div>
  );
}

export function MaskHeading({ children, className = "", delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`overflow-hidden py-0.5 -my-0.5 ${className}`}>
      <motion.div
        initial={prefersReducedMotion ? false : { y: "105%", opacity: 0.2 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={VIEWPORT}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.65, delay, ease: EASE_OUT_EXPO }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

export function RevealItem({ children, className = "", delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.55, delay, ease: EASE_OUT_EXPO }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = "",
  stagger = 0.06,
  delayChildren = 0.05,
  as = "div",
}) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motionTags[as] || motion.div;

  const variants = {
    hidden: {},
    visible: {
      transition: prefersReducedMotion
        ? { staggerChildren: 0, delayChildren: 0 }
        : { staggerChildren: stagger, delayChildren },
    },
  };

  return (
    <Component
      variants={variants}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT}
      className={className}
    >
      {children}
    </Component>
  );
}

export function StaggerChild({
  children,
  className = "",
  x = 0,
  y = 18,
  as = "div",
}) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motionTags[as] || motion.div;

  const variants = {
    hidden: prefersReducedMotion ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.48, ease: EASE_OUT_EXPO },
    },
  };

  return (
    <Component variants={variants} className={className}>
      {children}
    </Component>
  );
}

export function ScrollCurtainBand({ children, className = "" }) {
  const wrapperRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "start 0.32"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  return (
    <div ref={wrapperRef} className="relative">
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { scale, borderRadius, y, opacity }
        }
        className={`relative overflow-hidden origin-top ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ParallaxFrame({ children, className = "", offset = 18 }) {
  const frameRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={frameRef} className={`relative ${className}`}>
      <motion.div style={prefersReducedMotion ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
