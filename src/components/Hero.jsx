"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { companyInfo } from "@/data/siteContent";
import HiveSphere from "@/components/HiveSphere";

const EASE = [0.22, 1, 0.36, 1];

const headlineLines = [
  "Turning your problems",
  "into remarkable",
  "solutions.",
];

export default function Hero() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothExit = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  const copyY = useTransform(smoothExit, [0, 0.9], [0, -64]);
  const copyOpacity = useTransform(smoothExit, [0, 0.68], [1, 0]);
  const copyScale = useTransform(smoothExit, [0, 0.9], [1, 0.95]);

  const sphereY = useTransform(smoothExit, [0, 1], [0, 48]);
  const sphereScale = useTransform(smoothExit, [0, 0.9], [1, 0.9]);
  const sphereOpacity = useTransform(smoothExit, [0, 0.78], [1, 0]);

  const firstSentenceAbout =
    companyInfo.about.match(/^[^.!?]+[.!?]/)?.[0]?.trim() || companyInfo.about;

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-64px+24px)] lg:min-h-[calc(100svh-72px+24px)] items-center overflow-x-clip border-b border-line bg-canvas pt-8 pb-16 md:pt-10 md:pb-16 lg:pt-12 lg:pb-20"
    >
      <div className="mx-auto max-w-[1216px] w-full px-5 md:px-8 grid grid-cols-1 items-center gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        {/* Left Column: Editorial Statement & CTAs (outer scroll-exit, inner landing) */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: copyY, opacity: copyOpacity, scale: copyScale }
          }
          className="lg:col-span-6 relative z-10 will-change-transform"
        >
          <h1 className="font-display text-[clamp(2.15rem,9.8vw,2.85rem)] md:text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[1.02] md:leading-[0.98] tracking-[-0.04em] text-ink">
            {headlineLines.map((line, i) => (
              <motion.span
                key={line}
                className={i === 0 ? "block md:whitespace-nowrap" : "block"}
                initial={prefersReduced ? false : { y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.55, delay: i * 0.09, ease: EASE }
                }
              >
                {line}
                {i < headlineLines.length - 1 ? " " : ""}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-5 md:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-body max-w-[50ch]"
            initial={prefersReduced ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.32, ease: EASE }
            }
          >
            {firstSentenceAbout}
          </motion.p>

          <motion.div
            className="mt-6 lg:mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5"
            initial={prefersReduced ? false : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.42, ease: EASE }
            }
          >
            <a
              href="#works"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-obsidian px-5 py-3 min-h-[48px] sm:min-h-0 text-sm font-medium text-white transition-colors duration-300 hover:bg-gold active:bg-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Explore Platforms</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] rounded-md border border-line bg-canvas px-4 text-sm font-medium text-ink transition-colors hover:text-gold-text hover:border-gold sm:min-h-0 sm:rounded-sm sm:border-0 sm:bg-transparent sm:p-0 sm:underline sm:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              Request Demo
            </a>
          </motion.div>

          {/* Exclusive Mobile Living HiveSphere Stage */}
          <div className="mt-8 md:hidden relative flex items-center justify-center rounded-[20px] border border-line bg-stone/60 px-4 py-5 overflow-hidden">
            <div className="w-[245px] sm:w-[290px] max-w-full">
              <HiveSphere scrollYProgress={scrollYProgress} />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Parametric Honeycomb Sphere (Desktop/Tablet Preserved) */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: sphereY, scale: sphereScale, opacity: sphereOpacity }
          }
          className="hidden md:flex lg:col-span-6 items-center justify-center lg:justify-end will-change-transform"
        >
          <div className="w-full max-w-[400px] lg:max-w-[min(500px,64svh)] lg:-mr-10 xl:-mr-16">
            <HiveSphere scrollYProgress={scrollYProgress} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
