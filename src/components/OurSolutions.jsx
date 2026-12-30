"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { platforms } from "@/data/platforms";
import PlatformArtwork from "@/components/PlatformArtwork";
import { KineticHeading, StaggerBlock } from "@/components/MotionFlow";
import { Magnetic, Tilt3D } from "@/components/ExperienceShell";

const JUMP_LABELS = ["Fleet", "Service Desk", "HIMS"];
const WATERMARK_LABELS = ["FLEET", "SERVICE DESK", "HIMS"];
const EASE = [0.22, 1, 0.36, 1];

const CARD_TRANSFORMS = [
  {
    scaleIn: [0.0, 0.24, 0.36],
    scaleOut: [1, 1, 1.08],
    rotateIn: [0.0, 0.24, 0.36],
    rotateOut: [0, 0, -8],
    yIn: [0.0, 0.24, 0.36],
    yOut: [0, 0, -70],
    opacityIn: [0.0, 0.25, 0.36],
    opacityOut: [1, 1, 0],
  },
  {
    scaleIn: [0.28, 0.4, 0.58, 0.7],
    scaleOut: [0.8, 1, 1, 1.08],
    rotateIn: [0.28, 0.4, 0.58, 0.7],
    rotateOut: [14, 0, 0, -8],
    yIn: [0.28, 0.4, 0.58, 0.7],
    yOut: [80, 0, 0, -70],
    opacityIn: [0.28, 0.38, 0.6, 0.7],
    opacityOut: [0, 1, 1, 0],
  },
  {
    scaleIn: [0.64, 0.78, 1.0],
    scaleOut: [0.8, 1, 1],
    rotateIn: [0.64, 0.78, 1.0],
    rotateOut: [14, 0, 0],
    yIn: [0.64, 0.78, 1.0],
    yOut: [80, 0, 0],
    opacityIn: [0.64, 0.74, 1.0],
    opacityOut: [0, 1, 1],
  },
];

function MonolithPanelContent({ platform, index, total }) {
  const indexStr = String(index + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");

  return (
    <div className="grid h-full w-full grid-cols-12 rounded-[28px] border border-line bg-white shadow-[0_24px_70px_rgba(20,18,16,0.08)]">
      {/* Left: Ultra-Minimal Editorial Copy */}
      <div className="col-span-6 flex flex-col justify-between p-10 xl:p-12">
        <span className="font-mono text-xs font-medium tracking-[0.18em] text-gold-text tabular-nums">
          {indexStr} / {totalStr}
        </span>

        <div className="my-auto py-6">
          <h3 className="font-display text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
            {platform.name}
          </h3>
          <p className="mt-4 max-w-[38ch] text-base lg:text-[17px] leading-relaxed text-body">
            {platform.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Magnetic strength={0.2}>
            <Link
              href={`/products/${platform.slug}`}
              data-cursor="OPEN"
              className="btn-gold-sweep inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-obsidian px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span>Explore Platform</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Magnetic>

          <Link
            href={`/?product=${platform.slug}#contact`}
            data-cursor="TALK"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-line bg-canvas px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-gold hover:text-gold-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            Request Demo
          </Link>
        </div>
      </div>

      {/* Right: Warm Champagne Stone Artwork Stage */}
      <div className="col-span-6 flex p-6 xl:p-7">
        <div className="flex flex-1 items-center justify-center overflow-hidden rounded-[20px] border border-line/70 bg-stone p-4 [&>div]:bg-transparent [&>div]:p-0">
          <PlatformArtwork platform={platform} />
        </div>
      </div>
    </div>
  );
}

function MonolithCard({ platform, index, total, progress, isActive, prefersReduced }) {
  const cfg = CARD_TRANSFORMS[index];
  const scale = useTransform(progress, cfg.scaleIn, cfg.scaleOut);
  const rotateX = useTransform(progress, cfg.rotateIn, cfg.rotateOut);
  const y = useTransform(progress, cfg.yIn, cfg.yOut);
  const opacity = useTransform(progress, cfg.opacityIn, cfg.opacityOut);

  return (
    <motion.div
      aria-hidden={!isActive}
      style={
        prefersReduced
          ? {
              opacity: isActive ? 1 : 0,
              zIndex: isActive ? 20 : 1,
            }
          : {
              scale,
              rotateX,
              y,
              opacity,
              transformStyle: "preserve-3d",
              zIndex: isActive ? 20 : index + 1,
            }
      }
      className={`absolute inset-0 will-change-transform ${
        isActive ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <Tilt3D maxTilt={5} className="h-full w-full rounded-[28px]">
        <MonolithPanelContent platform={platform} index={index} total={total} />
      </Tilt3D>
    </motion.div>
  );
}

export default function OurSolutions() {
  const trackRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const watermarkY = useTransform(smoothProgress, [0, 1], [110, -110]);

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const next = v < 0.34 ? 0 : v < 0.68 ? 1 : 2;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const scrollToIndex = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    if (prefersReduced) {
      setActiveIndex(idx);
      return;
    }
    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const maxScroll = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetProgress = idx === 0 ? 0.05 : idx === 1 ? 0.5 : 0.95;
    window.scrollTo({
      top: top + maxScroll * targetProgress,
      behavior: "smooth",
    });
  };

  const activeMobilePlatform = platforms[mobileIndex] || platforms[0];

  return (
    <section
      id="works"
      className="relative z-20 -mt-6 rounded-t-[20px] lg:rounded-t-[24px] bg-canvas text-ink shadow-[0_-16px_40px_rgba(18,17,15,0.12)] scroll-mt-[88px] overflow-x-clip"
    >
      {/* Desktop 3D Perspective Monolith Tunnel */}
      <div ref={trackRef} className="hidden lg:block relative h-[320vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16">
          {/* Drifting Architectural Watermark */}
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? undefined : { y: watermarkY }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
          >
            <span className="font-display font-bold tracking-[-0.06em] whitespace-nowrap text-[clamp(8rem,20vw,18rem)] leading-none text-ink/[0.04]">
              {String(activeIndex + 1).padStart(2, "0")}{" "}
              {WATERMARK_LABELS[activeIndex] || ""}
            </span>
          </motion.div>

          {/* Top HUD Bar */}
          <div className="relative z-30 mx-auto mb-7 flex w-full max-w-[1240px] items-center justify-between gap-6 px-10">
            <KineticHeading
              as="h2"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              Our Solutions
            </KineticHeading>

            <div
              role="tablist"
              aria-label="In-house platforms"
              className="inline-flex items-center gap-1 rounded-full border border-line bg-stone p-1"
            >
              {platforms.map((p, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => scrollToIndex(idx)}
                    className={`relative rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      isSelected
                        ? "text-white"
                        : "text-body hover:text-ink"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="monolithTab"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { duration: 0.28, ease: EASE }
                        }
                        className="absolute inset-0 rounded-full bg-obsidian"
                      />
                    )}
                    <span className="relative z-10">
                      0{idx + 1} {JUMP_LABELS[idx] || p.shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Perspective Monolith Stage */}
          <div className="relative z-20 mx-auto h-[min(540px,calc(100svh-185px))] w-full max-w-[1240px] px-10">
            <div className="relative h-full w-full [perspective:1400px]">
              {platforms.map((p, idx) => (
                <MonolithCard
                  key={p.slug}
                  platform={p}
                  index={idx}
                  total={platforms.length}
                  progress={smoothProgress}
                  isActive={activeIndex === idx}
                  prefersReduced={Boolean(prefersReduced)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet 3-Segment Switcher + Single Monolith Card */}
      <div className="lg:hidden bg-canvas px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-[600px]">
          <KineticHeading
            as="h2"
            className="font-display text-[clamp(2rem,6vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink"
          >
            Our Solutions
          </KineticHeading>

          <StaggerBlock delay={0.1} y={16}>
            <div
              role="tablist"
              aria-label="In-house platforms"
              className="mt-6 grid grid-cols-3 gap-1 rounded-full border border-line bg-stone p-1"
            >
              {platforms.map((p, idx) => {
                const isSelected = mobileIndex === idx;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setMobileIndex(idx)}
                    className={`relative min-h-[44px] rounded-full px-2 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      isSelected
                        ? "text-white"
                        : "text-body hover:text-ink"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="mobileMonolithTab"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { duration: 0.25, ease: EASE }
                        }
                        className="absolute inset-0 rounded-full bg-obsidian"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">
                      {JUMP_LABELS[idx] || p.shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </StaggerBlock>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeMobilePlatform.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={
                prefersReduced ? { duration: 0 } : { duration: 0.26, ease: EASE }
              }
              className="mt-6 rounded-[24px] border border-line bg-white shadow-[0_18px_44px_rgba(20,18,16,0.07)]"
            >
              <div className="p-4 pb-0">
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[16px] border border-line/70 bg-stone p-4 [&>div]:bg-transparent [&>div]:p-0">
                  <PlatformArtwork platform={activeMobilePlatform} />
                </div>
              </div>

              <div className="p-6">
                <span className="font-mono text-xs font-medium tracking-[0.16em] text-gold-text tabular-nums">
                  {String(mobileIndex + 1).padStart(2, "0")} /{" "}
                  {String(platforms.length).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink">
                  {activeMobilePlatform.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">
                  {activeMobilePlatform.tagline}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/products/${activeMobilePlatform.slug}`}
                    className="btn-gold-sweep inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-obsidian px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gold active:bg-gold"
                  >
                    <span>Explore Platform</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/?product=${activeMobilePlatform.slug}#contact`}
                    className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full border border-line bg-canvas px-5 text-sm font-medium text-ink transition-colors hover:border-gold hover:text-gold-text"
                  >
                    Request Demo
                  </Link>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
