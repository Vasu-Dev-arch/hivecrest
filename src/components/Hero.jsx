"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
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

  const firstSentenceAbout =
    companyInfo.about.match(/^[^.!?]+[.!?]/)?.[0]?.trim() || companyInfo.about;

  return (
    <section
      ref={heroRef}
      className="relative overflow-x-clip border-b border-line bg-canvas pt-14 pb-12 lg:pt-20 lg:pb-14"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 items-center gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        {/* Left Column: Editorial Statement & CTAs */}
        <div className="lg:col-span-6 relative z-10">
          <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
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
            className="mt-6 text-lg leading-8 text-body max-w-[50ch]"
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
            className="mt-7 flex flex-wrap items-center gap-5"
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
              className="group inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Explore Platforms</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-ink underline underline-offset-4 hover:text-gold-text transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              Request Demo
            </a>
          </motion.div>
        </div>

        {/* Right Column: Parametric Honeycomb Sphere */}
        <div className="hidden md:flex lg:col-span-6 items-center justify-center lg:justify-end">
          <div className="w-full max-w-[400px] lg:max-w-[500px] lg:-mr-10 xl:-mr-16">
            <HiveSphere scrollYProgress={scrollYProgress} />
          </div>
        </div>
      </div>
    </section>
  );
}
