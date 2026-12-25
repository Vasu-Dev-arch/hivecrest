"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { Award, Building2, ChevronDown } from "lucide-react";
import { companyInfo, visionMission } from "@/data/siteContent";

function CredentialCard({ label, badgeUrl, index }) {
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
    <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#14161A] p-3.5">
      <div className="h-9 w-24 rounded-md bg-white px-2.5 py-1 flex items-center justify-center shrink-0">
        <img
          ref={imgRef}
          src={badgeUrl}
          alt={label}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={
            status === "loaded"
              ? "max-h-6 max-w-full object-contain"
              : "hidden"
          }
        />
        {status !== "loaded" && (
          <FallbackIcon
            className="h-4 w-4 text-amber-600"
            aria-hidden="true"
          />
        )}
      </div>
      <span className="text-xs sm:text-sm font-medium text-zinc-200 leading-snug">
        {label}
      </span>
    </div>
  );
}

export default function AboutVision() {
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activePillar =
    visionMission.mission[activePillarIdx] || visionMission.mission[0];

  return (
    <MotionConfig reducedMotion="user">
      {/* Part A: Editorial Obsidian Vision Band */}
      <section
        id="about"
        className="scroll-mt-16 bg-[#0E0F12] text-white py-20 lg:py-24"
      >
        <div
          id="vision"
          className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center"
        >
          {/* Left: Vision Statement */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-400">
              03 / Our Vision
            </p>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
              {visionMission.vision}
            </h2>
          </motion.div>

          {/* Right: Credentials + Collapsible Company Overview */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.3, delay: 0.06, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-8 space-y-4"
          >
            <div className="space-y-3">
              {companyInfo.credentials.map((credential, index) => (
                <CredentialCard
                  key={credential.label}
                  label={credential.label}
                  badgeUrl={credential.badgeUrl}
                  index={index}
                />
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                aria-expanded={overviewOpen}
                aria-controls="company-overview-panel"
                onClick={() => setOverviewOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-400 hover:text-amber-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm"
              >
                <span>Company Overview</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    overviewOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {overviewOpen && (
                  <motion.div
                    id="company-overview-panel"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, height: 0 }
                    }
                    animate={{ opacity: 1, height: "auto" }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, height: 0 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="overflow-hidden"
                  >
                    <p className="pt-3 text-sm leading-relaxed text-zinc-300">
                      {companyInfo.about}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Part B: Interactive 5-Pillar Mission Stepper */}
      <section className="bg-white py-16 lg:py-20 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-700">
              Our Mission &middot; Five Pillars
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              Select a pillar to inspect
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Mission pillars"
            className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2"
          >
            {visionMission.mission.map((pillar, idx) => {
              const isSelected = activePillarIdx === idx;
              return (
                <button
                  key={pillar.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillarIdx(idx)}
                  className={`relative rounded-lg border p-4 text-left transition-colors cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12] ${
                    isSelected
                      ? "bg-[#F5F6F8] border-zinc-300 text-[#0E0F12]"
                      : "bg-white border-zinc-200 text-zinc-600 hover:bg-[#F5F6F8]/60 hover:text-[#0E0F12]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="mission-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-amber-600 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? "text-amber-700 font-medium" : "text-zinc-400"
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <p className="mt-2 font-display text-sm font-semibold leading-snug">
                    {pillar.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Single Crisp Display Stage */}
          <div className="mt-6 bg-[#F5F6F8] border border-zinc-200 rounded-xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.number}
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
                }
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-700">
                    Pillar {activePillar.number} &middot; {activePillar.title}
                  </p>
                  <p className="mt-2 font-display text-lg sm:text-2xl font-semibold tracking-tight text-[#0E0F12] max-w-3xl">
                    {activePillar.description}
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                  {activePillar.number} / 05
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
