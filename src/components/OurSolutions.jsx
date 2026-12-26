"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { platforms } from "@/data/platforms";
import Rise from "@/components/Rise";
import PlatformArtwork from "@/components/PlatformArtwork";

const STEP_PROGRESS = [0, 0.5, 0.94];

function getLeadSentence(overview) {
  return overview.split(". ")[0].replace(/\.$/, "") + ".";
}

function CardBody({ platform }) {
  const lead = getLeadSentence(platform.overview);

  return (
    <div className="grid grid-cols-12 h-full">
      {/* Left Visual Panel */}
      <div className="col-span-5 bg-stone border-r border-line p-4 flex flex-col justify-between min-h-0">
        <PlatformArtwork platform={platform} />
      </div>

      {/* Right Content Panel */}
      <div className="col-span-7 p-7 xl:p-8 flex flex-col justify-between bg-canvas min-h-0">
        <div>
          <h3 className="font-display text-2xl xl:text-[26px] font-semibold leading-tight tracking-[-0.03em] text-ink">
            {platform.name}
          </h3>
          <p className="mt-2 text-sm font-medium text-gold-text">
            {platform.tagline}
          </p>
          <p className="mt-4 text-[15px] leading-6 text-body">{lead}</p>
        </div>

        <div className="pt-5 border-t border-line flex items-center justify-between gap-4">
          <Link
            href={`/products/${platform.slug}`}
            className="group/btn inline-flex items-center gap-2 rounded-md bg-obsidian px-4 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <span>Explore solution</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <Link
            href={`/?product=${platform.slug}#contact`}
            className="text-xs font-medium text-body underline underline-offset-4 hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm shrink-0"
          >
            Request Demo
          </Link>
        </div>
      </div>
    </div>
  );
}

function StackCard({
  platform,
  index,
  scrollYProgress,
  prefersReduced,
  isReducedActive,
}) {
  // Always call useTransform unconditionally to obey Rules of Hooks.
  const x = useTransform(
    scrollYProgress,
    index === 0
      ? [0, 0.5, 1]
      : index === 1
      ? [0, 0.08, 0.48, 0.55, 0.95, 1]
      : [0, 0.44, 0.5, 0.9, 1],
    index === 0
      ? ["0%", "-3.5%", "-6.5%"]
      : index === 1
      ? ["118%", "118%", "4.1%", "4.1%", "1.8%", "1.8%"]
      : ["140%", "114%", "114%", "10%", "10%"]
  );

  const y = useTransform(
    scrollYProgress,
    index === 0
      ? [0, 0.5, 1]
      : index === 1
      ? [0, 0.08, 0.48, 0.55, 0.95, 1]
      : [0, 0.44, 0.5, 0.9, 1],
    index === 0
      ? [-16, -24, -32]
      : index === 1
      ? [8, 8, 0, 0, -8, -8]
      : [28, 22, 22, 22, 22]
  );

  const scale = useTransform(
    scrollYProgress,
    index === 0
      ? [0, 0.5, 1]
      : index === 1
      ? [0, 0.55, 0.95, 1]
      : [0, 1],
    index === 0
      ? [1, 0.97, 0.94]
      : index === 1
      ? [1, 1, 0.97, 0.97]
      : [1, 1]
  );

  const rotate = useTransform(
    scrollYProgress,
    index === 0
      ? [0, 1]
      : index === 1
      ? [0, 0.08, 0.48, 1]
      : [0, 0.44, 0.5, 0.9, 1],
    index === 0 ? [0, 0] : index === 1 ? [3, 3, 0, 0] : [4, 2.5, 2.5, 0, 0]
  );

  const zClass = index === 0 ? "z-10" : index === 1 ? "z-20" : "z-30";

  const reducedStyle = {
    x: isReducedActive ? `${index * 4}%` : index === 0 ? "0%" : "118%",
    y: index === 0 ? -16 : index === 1 ? 0 : 18,
    scale: 1,
    rotate: 0,
  };

  return (
    <div
      className={`pointer-events-none absolute inset-y-0 left-[8%] flex w-[min(680px,74%)] items-center ${zClass}`}
    >
      <motion.article
        style={prefersReduced ? reducedStyle : { x, y, scale, rotate }}
        className="pointer-events-auto relative h-[min(420px,76%)] w-full overflow-hidden rounded-[18px] border border-line bg-canvas shadow-[0_24px_60px_rgba(0,0,0,0.38)] will-change-transform"
      >
        <CardBody platform={platform} />
      </motion.article>
    </div>
  );
}

export default function OurSolutions() {
  const trackRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReduced) return;
    if (latest < 0.34) {
      if (activeStep !== 0) setActiveStep(0);
    } else if (latest < 0.72) {
      if (activeStep !== 1) setActiveStep(1);
    } else if (activeStep !== 2) {
      setActiveStep(2);
    }
  });

  const handleStepClick = (idx) => {
    if (prefersReduced) {
      setActiveStep(idx);
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
    const targetY = trackTop + STEP_PROGRESS[idx] * scrollable;

    setActiveStep(idx);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section id="works" className="scroll-mt-[72px] bg-canvas pb-12 lg:pb-16">
      {/* Section Header */}
      <div className="mx-auto max-w-[1216px] px-5 pt-16 pb-8 md:px-8 lg:pt-20 lg:pb-10">
        <Rise>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
            Our Solutions
          </h2>
        </Rise>
      </div>

      {/* Desktop Scroll-Stacking Card Deck */}
      <div ref={trackRef} className="hidden lg:block relative h-[280vh]">
        <div className="sticky top-[88px] flex h-[calc(100svh-112px)] min-h-[520px] max-h-[660px] items-center">
          <div className="mx-auto h-full w-full max-w-[1216px] px-5 md:px-8">
            <div className="relative h-full w-full overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-[#12110F] via-[#1B1712] to-[#3A2B14]">
              {/* Subtle warm gold architectural radial depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 82% 24%, rgba(226, 185, 89, 0.14) 0%, rgba(226, 185, 89, 0) 52%)",
                }}
              />

              {/* Stacking Cards */}
              {platforms.map((platform, idx) => (
                <StackCard
                  key={platform.slug}
                  platform={platform}
                  index={idx}
                  scrollYProgress={scrollYProgress}
                  prefersReduced={prefersReduced}
                  isReducedActive={idx <= activeStep}
                />
              ))}

              {/* Bottom-Left Subtle Step Pills */}
              <div
                className="absolute bottom-5 left-7 z-40 flex items-center gap-2"
                role="tablist"
                aria-label="In-house platforms"
              >
                {platforms.map((p, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleStepClick(idx)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright ${
                        isActive
                          ? "bg-gold-bright text-obsidian"
                          : "border border-white/15 bg-obsidian/70 text-white/75 hover:border-white/35 hover:text-white"
                      }`}
                    >
                      {p.shortName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Sticky-Stacking Card Deck */}
      <div className="lg:hidden mx-auto max-w-[1216px] px-5 sm:px-6 pb-8 pt-2 space-y-6">
        {platforms.map((platform, index) => {
          const lead = getLeadSentence(platform.overview);
          const stickyOffsets = ["top-[76px]", "top-[90px]", "top-[104px]"];
          const zClasses = ["z-10", "z-20", "z-30"];

          return (
            <article
              key={platform.slug}
              className={`sticky ${stickyOffsets[index] || "top-[104px]"} ${
                zClasses[index] || "z-30"
              } overflow-hidden rounded-[20px] border border-line bg-canvas shadow-[0_14px_34px_rgba(18,17,15,0.10)]`}
            >
              {/* Top Obsidian Header Bar */}
              <div className="flex items-center justify-between bg-obsidian px-5 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] text-gold-bright tabular-nums">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gold-bright"
                    aria-hidden="true"
                  />
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(platforms.length).padStart(2, "0")}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-white/60 tabular-nums">
                  {platform.modules.length} modules
                </span>
              </div>

              {/* Visual Frame */}
              <div className="flex h-44 sm:h-52 w-full items-center justify-center border-b border-line bg-stone p-4">
                <PlatformArtwork platform={platform} />
              </div>

              {/* Content Body */}
              <div className="bg-canvas p-5 sm:p-6">
                <h3 className="font-display text-xl sm:text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink">
                  {platform.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-gold-text">
                  {platform.tagline}
                </p>
                <p className="mt-3 text-[15px] leading-6 text-body">{lead}</p>

                <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-3">
                  <Link
                    href={`/products/${platform.slug}`}
                    className="group/btn inline-flex items-center gap-2 rounded-md bg-obsidian px-4 min-h-[44px] text-sm font-medium text-white transition-colors duration-300 hover:bg-gold active:bg-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                  >
                    <span>Explore solution</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href={`/?product=${platform.slug}#contact`}
                    className="inline-flex items-center min-h-[44px] text-xs font-medium text-body underline underline-offset-4 hover:text-ink transition-colors shrink-0"
                  >
                    Request Demo
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
