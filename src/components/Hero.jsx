"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Check,
  FileCheck2,
  Headset,
  Hospital,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import {
  companyInfo,
  gjGlobalPortfolio,
  inHouseProducts,
} from "@/data/siteContent";

const EASE_EXPO = [0.16, 1, 0.3, 1];
const EASE_LINE = [0.22, 1, 0.36, 1];

const stageTabs = [
  { id: "fleet-management", num: "01", label: "Fleet", mod: "7 Mod" },
  { id: "service-desk", num: "02", label: "Service Desk", mod: "7 Mod" },
  { id: "hims", num: "03", label: "HIMS", mod: "10 Mod" },
];

const waveformBars = [0.35, 0.72, 0.54, 0.92, 0.64, 0.85, 0.42, 0.78, 0.96, 0.58, 0.76, 0.45];

function RecognitionBadge({ label, badgeUrl, index }) {
  const [status, setStatus] = useState("loading");
  const imgRef = useRef(null);
  const FallbackIcon = index === 0 ? Award : Building2;

  useEffect(() => {
    if (
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setStatus("loaded");
    }
  }, []);

  return (
    <div className="flex items-center gap-2.5">
      <img
        ref={imgRef}
        src={badgeUrl}
        alt={label}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={
          status === "loaded"
            ? "h-7 w-auto object-contain mix-blend-multiply shrink-0"
            : "hidden"
        }
      />
      {status !== "loaded" && (
        <FallbackIcon
          className="h-4 w-4 text-[#A8761A] shrink-0"
          aria-hidden="true"
        />
      )}
      <span className="text-xs font-medium text-[#57524A]">{label}</span>
    </div>
  );
}

function FleetBlueprint({ prefersReducedMotion }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-300">
        <span>Architecture // Fleet Operations</span>
        <span className="text-[#E2B959]">07 Core Modules</span>
      </div>

      {/* Node Circuit */}
      <div className="relative space-y-3">
        <div className="grid sm:grid-cols-2 gap-3 relative z-10">
          <div className="rounded-xl border border-white/10 bg-[#1A1815] p-4">
            <div className="flex items-center justify-between gap-2">
              <Truck className="h-4 w-4 text-[#E2B959]" aria-hidden="true" />
              <span className="font-mono text-[10px] text-stone-300">01</span>
            </div>
            <p className="mt-2.5 font-display text-sm font-semibold text-white">
              Vehicle &amp; Fleet
            </p>
            <p className="mt-1 text-xs text-stone-300">
              Registration &middot; Availability &middot; Allocation
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#1A1815] p-4">
            <div className="flex items-center justify-between gap-2">
              <Users className="h-4 w-4 text-[#E2B959]" aria-hidden="true" />
              <span className="font-mono text-[10px] text-stone-300">02</span>
            </div>
            <p className="mt-2.5 font-display text-sm font-semibold text-white">
              Trip &amp; Crew
            </p>
            <p className="mt-1 text-xs text-stone-300">
              Contract &amp; Spot Trips &middot; Settlements
            </p>
          </div>
        </div>

        {/* Animated Dashed SVG Circuit Connector */}
        <div className="relative h-7 flex items-center justify-center" aria-hidden="true">
          <svg
            viewBox="0 0 360 28"
            className="w-full h-7 overflow-visible"
            fill="none"
          >
            <path
              d="M90 0 V14 H270 V28"
              stroke="rgba(226,185,89,0.2)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            {!prefersReducedMotion && (
              <motion.path
                d="M90 0 V14 H270 V28"
                stroke="#E2B959"
                strokeWidth="1.5"
                strokeDasharray="18 240"
                animate={{ strokeDashoffset: [258, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
              />
            )}
          </svg>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 relative z-10">
          <div className="rounded-xl border border-[#D4A642]/30 bg-[#1A1815] p-4">
            <div className="flex items-center justify-between gap-2">
              <FileCheck2
                className="h-4 w-4 text-[#E2B959]"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] text-[#E2B959]">OCR</span>
            </div>
            <p className="mt-2.5 font-display text-sm font-semibold text-white">
              OCR Compliance
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["RC", "Insurance", "PUC"].map((doc, i) => (
                <motion.span
                  key={doc}
                  initial={prefersReducedMotion ? false : { opacity: 0.65 }}
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: [0.7, 1, 0.7] }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 2.4,
                          repeat: Infinity,
                          delay: i * 0.45,
                          ease: "easeInOut",
                        }
                  }
                  className="inline-flex items-center gap-1 rounded border border-[#D4A642]/35 bg-[#D4A642]/10 px-2 py-0.5 font-mono text-[10px] text-[#E2B959]"
                >
                  <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  {doc}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#1A1815] p-4">
            <div className="flex items-center justify-between gap-2">
              <Wrench className="h-4 w-4 text-[#E2B959]" aria-hidden="true" />
              <span className="font-mono text-[10px] text-stone-300">07</span>
            </div>
            <p className="mt-2.5 font-display text-sm font-semibold text-white">
              Maintenance &amp; Analytics
            </p>
            <p className="mt-1 text-xs text-stone-300">
              Work Orders &middot; Freight &amp; Utilization
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceDeskBlueprint({ prefersReducedMotion }) {
  const [toneIndex, setToneIndex] = useState(0);
  const tones = ["Calm", "Neutral", "Harsh"];

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const interval = setInterval(() => {
      setToneIndex((prev) => (prev + 1) % tones.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-300">
        <span>Architecture // Call Intelligence</span>
        <span className="text-[#E2B959]">07 Core Modules</span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#1A1815] p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Headset className="h-4 w-4 text-[#E2B959]" aria-hidden="true" />
            <span className="font-display text-sm font-semibold text-white">
              MOM AI Transcription
            </span>
          </div>
          <span className="font-mono text-[10px] text-stone-300 uppercase">
            Searchable Text
          </span>
        </div>

        {/* 12-Bar Audio Waveform */}
        <div
          className="h-10 flex items-end gap-1.5 px-3 py-2 rounded-lg bg-[#12110F] border border-white/10"
          aria-hidden="true"
        >
          {waveformBars.map((bar, idx) => (
            <motion.span
              key={idx}
              className="flex-1 rounded-xs bg-[#E2B959]/85"
              style={{ height: `${Math.round(bar * 100)}%` }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      scaleY: [
                        bar,
                        Math.min(1, bar + 0.35),
                        Math.max(0.25, bar - 0.2),
                        bar,
                      ],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 1.5,
                      repeat: Infinity,
                      delay: idx * 0.09,
                      ease: "easeInOut",
                    }
              }
            />
          ))}
        </div>

        <p className="font-mono text-[11px] text-stone-300 leading-relaxed">
          &gt; Converts recorded customer calls into structured, searchable
          call transcripts.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#D4A642]/30 bg-[#1A1815] p-4">
          <p className="font-display text-sm font-semibold text-white">
            Tone Classification
          </p>
          <div className="mt-2.5 flex items-center gap-1.5">
            {tones.map((tone, idx) => {
              const selected = toneIndex === idx;
              return (
                <span
                  key={tone}
                  className={`px-2.5 py-1 rounded font-mono text-[10px] border transition-colors ${
                    selected
                      ? "bg-[#D4A642]/15 border-[#D4A642]/45 text-[#E2B959]"
                      : "bg-[#12110F] border-white/10 text-stone-300"
                  }`}
                >
                  {tone}
                </span>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#1A1815] p-4">
          <p className="font-display text-sm font-semibold text-white">
            ICRE Performance Insights
          </p>
          <p className="mt-1.5 text-xs text-stone-300 leading-relaxed">
            Call Classification &middot; Repeated Call Prevention
          </p>
        </div>
      </div>
    </div>
  );
}

function HimsBlueprint({ prefersReducedMotion }) {
  const [activeNode, setActiveNode] = useState(0);
  const pipeline = [
    { step: "01", title: "Patient Registration", sub: "Digital Profiles" },
    { step: "02", title: "OP / IP Care", sub: "Visits & Admissions" },
    { step: "03", title: "EMR Core", sub: "Clinical History" },
    { step: "04", title: "Pharmacy & Lab", sub: "Stock & Samples" },
    { step: "05", title: "Billing & Reports", sub: "Analytics" },
  ];

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % pipeline.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, pipeline.length]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-300">
        <span>Architecture // Connected Hospital</span>
        <span className="text-[#E2B959]">10 Core Modules</span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#1A1815] p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Hospital className="h-4 w-4 text-[#E2B959]" aria-hidden="true" />
          <span className="font-display text-sm font-semibold text-white">
            Integrated Hospital Operations
          </span>
        </div>

        <div className="space-y-2">
          {pipeline.map((node, idx) => {
            const lit = activeNode === idx;
            return (
              <div
                key={node.step}
                className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2 transition-colors duration-300 ${
                  lit
                    ? "border-[#D4A642]/45 bg-[#D4A642]/[0.09]"
                    : "border-white/10 bg-[#12110F]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                      lit ? "bg-[#E2B959]" : "bg-stone-600"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] text-stone-300">
                    {node.step}
                  </span>
                  <span className="text-xs font-medium text-white">
                    {node.title}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-stone-300 hidden sm:inline">
                  {node.sub}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);
  const stageOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.88]);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const bootTimer = setTimeout(() => setIntroComplete(true), 950);
    return () => clearTimeout(bootTimer);
  }, [prefersReduced]);

  const introReady = introComplete || Boolean(prefersReduced);
  const autoPaused =
    !introReady || isHovered || manualPaused || Boolean(prefersReduced);

  useEffect(() => {
    if (autoPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % inHouseProducts.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [autoPaused]);

  const activeProduct = inHouseProducts[activeIdx] || inHouseProducts[0];
  const firstSentenceAbout =
    companyInfo.about.match(/^[^.!?]+[.!?]/)?.[0]?.trim() || companyInfo.about;

  const headlineLines = [
    "Turning your problems",
    "into remarkable",
    "solutions.",
  ];

  const totalPartnerProducts = gjGlobalPortfolio.domains.reduce(
    (sum, domain) => sum + domain.products.length,
    0
  );

  const openInspectorDrawer = (id) => {
    window.dispatchEvent(
      new CustomEvent("hivecrest:open-platform", { detail: { id } })
    );
  };

  return (
    <section
      ref={heroRef}
      className="relative bg-[#FDFCFA] border-b border-[#E5DFD3] overflow-x-clip"
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Swiss Editorial Statement */}
            <motion.div
              style={prefersReduced ? undefined : { y: leftY }}
              className="lg:col-span-6"
            >
              {/* Beat 1: Eyebrow Hairline & Label */}
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#A8761A] flex items-center gap-3">
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.55, delay: 0.05, ease: EASE_LINE }
                  }
                  className="h-[2px] w-12 bg-gradient-to-r from-[#D4A642] to-[#12110F] origin-left shrink-0"
                />
                <motion.span
                  initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.45, delay: 0.14, ease: EASE_EXPO }
                  }
                >
                  ENTERPRISE SOFTWARE ENGINEERING
                </motion.span>
              </p>

              {/* Beat 2: Masked 3-Line Editorial Headline Curtain */}
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.04em] leading-[1.02] text-[#141210]">
                {headlineLines.map((line, i) => (
                  <span
                    key={line}
                    className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
                  >
                    <motion.span
                      className="block"
                      initial={
                        prefersReduced ? false : { y: "110%", opacity: 0.01 }
                      }
                      animate={{ y: "0%", opacity: 1 }}
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : {
                              duration: 0.65,
                              delay: 0.12 + i * 0.09,
                              ease: EASE_EXPO,
                            }
                      }
                    >
                      {line}
                      {i < headlineLines.length - 1 ? " " : ""}
                    </motion.span>
                  </span>
                ))}
              </h1>

              {/* Beat 4: 1-Sentence Value Proposition */}
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.55, delay: 0.42, ease: EASE_EXPO }
                }
                className="mt-6 text-[16px] sm:text-[17px] text-[#57524A] leading-relaxed max-w-lg"
              >
                {firstSentenceAbout}
              </motion.p>

              {/* Beat 4: Tactile CTA Row (entrance on wrapper so hover/tap stay instantaneous) */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.48, delay: 0.52, ease: EASE_EXPO }
                  }
                >
                  <motion.a
                    href="#works"
                    whileHover={prefersReduced ? undefined : { y: -1 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                    transition={{ duration: 0.16, ease: EASE_EXPO }}
                    className="group inline-flex items-center gap-2.5 bg-[#12110F] hover:bg-[#221F1A] text-white h-12 px-6 rounded-md text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDFCFA]"
                  >
                    <span>Explore Our Platforms</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                </motion.div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.48, delay: 0.6, ease: EASE_EXPO }
                  }
                >
                  <motion.a
                    href="#contact"
                    whileHover={prefersReduced ? undefined : { y: -1 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                    transition={{ duration: 0.16, ease: EASE_EXPO }}
                    className="group inline-flex items-center gap-2 h-12 px-5 rounded-md border border-[#E5DFD3] hover:border-[#A8761A] text-[#141210] bg-white/50 hover:bg-[#FBF6EA] text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDFCFA]"
                  >
                    <span>Partner With Us</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A8761A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                </motion.div>
              </div>

              {/* Beat 4: Self-Drawing Trust Divider & Staggered Recognition Strip */}
              <div className="mt-10">
                <motion.div
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.6, delay: 0.64, ease: EASE_LINE }
                  }
                  className="h-px w-full bg-[#E5DFD3] origin-left mb-5"
                />
                <div className="flex flex-wrap items-center gap-6">
                  {companyInfo.credentials.map((credential, index) => (
                    <motion.div
                      key={credential.label}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : {
                              duration: 0.45,
                              delay: 0.72 + index * 0.08,
                              ease: EASE_EXPO,
                            }
                      }
                    >
                      <RecognitionBadge
                        label={credential.label}
                        badgeUrl={credential.badgeUrl}
                        index={index}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column: Outer scroll-linked wrapper (NO initial/animate here) */}
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { y: stageY, scale: stageScale, opacity: stageOpacity }
              }
              className="lg:col-span-6"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Beat 3: Inner Stage Bezel Landing Curtain */}
              <motion.div
                initial={
                  prefersReduced
                    ? false
                    : {
                        opacity: 0,
                        y: 24,
                        scale: 0.975,
                        clipPath: "inset(6% 0% 0% 0% round 16px)",
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  clipPath: "inset(0% 0% 0% 0% round 16px)",
                }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.72, delay: 0.26, ease: EASE_EXPO }
                }
                className="relative bg-[#12110F] text-white rounded-2xl border border-[#D4A642]/20 overflow-hidden shadow-[0_24px_60px_rgba(18,17,15,0.18)] bg-fine-grid"
              >
                {/* One-Time Brushed-Gold Rim Glint (plays once on load, never loops) */}
                {!prefersReduced && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-px overflow-hidden z-20"
                  >
                    <motion.div
                      initial={{ x: "-100%", opacity: 0 }}
                      animate={{ x: "260%", opacity: [0, 1, 1, 0] }}
                      transition={{
                        duration: 0.95,
                        delay: 0.58,
                        ease: EASE_LINE,
                      }}
                      className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#E2B959]/90 to-transparent"
                    />
                  </div>
                )}

                {/* Razor-thin Top Brushed-Gold Progress Bar (ignites after introComplete) */}
                <div className="h-[2px] w-full bg-white/10 overflow-hidden">
                  {!autoPaused ? (
                    <motion.div
                      key={`progress-${activeIdx}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6.5, ease: "linear" }}
                      style={{ transformOrigin: "left" }}
                      className="h-full w-full bg-[#E2B959]"
                    />
                  ) : introReady ? (
                    <div className="h-full w-full bg-[#E2B959]/70" />
                  ) : null}
                </div>

                {/* Interactive Top Switcher Bar */}
                <div
                  role="tablist"
                  aria-label="Preview flagship systems"
                  className="grid grid-cols-3 border-b border-white/10 bg-[#1A1815]"
                >
                  {stageTabs.map((tab, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <motion.button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        initial={
                          prefersReduced ? false : { opacity: 0, y: -6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : {
                                duration: 0.4,
                                delay: 0.46 + idx * 0.06,
                                ease: EASE_EXPO,
                              }
                        }
                        onClick={() => {
                          setActiveIdx(idx);
                          setManualPaused(true);
                        }}
                        className={`relative px-3 sm:px-4 py-3.5 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E2B959] ${
                          isActive
                            ? "text-white"
                            : "text-stone-300 hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="hero-stage-tab"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 bg-[#D4A642]/[0.08] border-b-2 border-b-[#E2B959] pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="text-xs font-medium truncate">
                            <span className="font-mono text-[#E2B959] mr-1.5">
                              {tab.num}
                            </span>
                            {tab.label}
                          </span>
                          <span className="hidden sm:inline font-mono text-[10px] text-stone-300 shrink-0">
                            {tab.mod}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Animated Visual Blueprint Body */}
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.5, delay: 0.55, ease: EASE_EXPO }
                  }
                  className="p-6 sm:p-8 min-h-[340px] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProduct.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }
                      }
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.25, ease: EASE_EXPO }
                      }
                    >
                      {activeProduct.id === "fleet-management" && (
                        <FleetBlueprint
                          prefersReducedMotion={Boolean(prefersReduced)}
                        />
                      )}
                      {activeProduct.id === "service-desk" && (
                        <ServiceDeskBlueprint
                          prefersReducedMotion={Boolean(prefersReduced)}
                        />
                      )}
                      {activeProduct.id === "hims" && (
                        <HimsBlueprint
                          prefersReducedMotion={Boolean(prefersReduced)}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                {/* Stage Footer Bar */}
                <div className="px-6 py-4 bg-[#1A1815] border-t border-white/10 flex items-center justify-between gap-4">
                  <p className="text-xs text-stone-300 truncate">
                    {activeProduct.tagline}
                  </p>
                  <button
                    type="button"
                    onClick={() => openInspectorDrawer(activeProduct.id)}
                    className="font-mono text-[11px] uppercase tracking-wider text-[#E2B959] hover:text-[#F0CF7B] whitespace-nowrap transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B959] rounded-sm"
                  >
                    Inspect Full Spec &rarr;
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Beat 5: Bottom Architectural Ticker Rail */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.5, delay: 0.82, ease: EASE_EXPO }
          }
          className="border-t border-[#E5DFD3] bg-[#F6F3EC]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#57524A]">
                In-House Suite
              </span>
              {inHouseProducts.map((product) => (
                <span key={product.id} className="inline-flex items-center gap-3">
                  <span className="text-[#C99B3B]" aria-hidden="true">
                    &middot;
                  </span>
                  <button
                    type="button"
                    onClick={() => openInspectorDrawer(product.id)}
                    className="font-medium text-[#141210] hover:text-[#A8761A] transition-colors cursor-pointer"
                  >
                    {product.id === "service-desk"
                      ? "Service Desk AI"
                      : product.shortName}
                  </button>
                </span>
              ))}
            </div>

            <a
              href="#collaboration"
              className="font-mono text-[11px] text-[#A8761A] hover:text-[#141210] transition-colors inline-flex items-center gap-1.5"
            >
              <span>
                GJ Global Collaboration &middot; {totalPartnerProducts} Products
                across {gjGlobalPortfolio.domains.length} Domains &rarr;
              </span>
            </a>
          </div>
        </motion.div>
      </section>
  );
}
