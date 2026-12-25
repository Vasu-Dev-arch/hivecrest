"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Building2,
  ChevronDown,
  Minus,
  Plus,
} from "lucide-react";
import { companyInfo, visionMission } from "@/data/siteContent";

function RecognitionLogo({ label, badgeUrl, index }) {
  const [imgFailed, setImgFailed] = useState(false);
  const FallbackIcon = index === 0 ? Award : Building2;

  return (
    <div className="inline-flex items-center gap-3">
      {!imgFailed ? (
        <img
          src={badgeUrl}
          alt={label}
          onError={() => setImgFailed(true)}
          className="h-8 w-auto object-contain mix-blend-multiply shrink-0"
        />
      ) : (
        <FallbackIcon
          className="h-4 w-4 text-amber-800 shrink-0"
          aria-hidden="true"
        />
      )}
      <span className="text-xs font-medium text-stone-700 whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

export default function AboutVision() {
  const [openIndex, setOpenIndex] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const togglePillar = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="about"
      className="scroll-mt-16 bg-[#F9F8F5] border-t border-stone-200 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Recognition Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.3, ease: "easeOut" }
          }
          className="py-5 border-y border-stone-200 flex flex-wrap items-center justify-between gap-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-500">
            Official Recognition
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {companyInfo.credentials.map((credential, index) => (
              <RecognitionLogo
                key={credential.label}
                label={credential.label}
                badgeUrl={credential.badgeUrl}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        {/* Asymmetric 12-Col Editorial Split */}
        <div className="mt-14 grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Vision Statement + Collapsible Overview */}
          <motion.div
            id="vision"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.3, ease: "easeOut" }
            }
            className="scroll-mt-24 lg:col-span-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-800">
              01 / Our Vision
            </p>

            <h2 className="mt-4 font-serif text-3xl sm:text-[2.15rem] leading-[1.2] text-[#111214]">
              {visionMission.vision}
            </h2>

            {/* Collapsible Company Overview */}
            <div className="mt-8 pt-5 border-t border-stone-200">
              <button
                type="button"
                aria-expanded={overviewOpen}
                aria-controls="company-overview-body"
                onClick={() => setOverviewOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 hover:text-[#111214] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50 rounded-sm"
              >
                <span>
                  {overviewOpen
                    ? "Hide Company Overview"
                    : "Read Company Overview"}
                </span>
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
                    id="company-overview-body"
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
                        : { duration: 0.22, ease: "easeOut" }
                    }
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-sm sm:text-[15px] leading-relaxed text-stone-600 max-w-md">
                      {companyInfo.about}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right: Interactive 5-Pillar Mission Accordion */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.3, delay: 0.05, ease: "easeOut" }
            }
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-500 mb-4">
              02 / Five Mission Pillars &mdash; Click to Explore
            </p>

            <div>
              {visionMission.mission.map((pillar, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={pillar.number}
                    className="border-t border-stone-200 last:border-b"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`mission-panel-${pillar.number}`}
                      onClick={() => togglePillar(index)}
                      className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50 rounded-sm"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-mono text-xs font-medium text-amber-800 shrink-0 tabular-nums">
                          {pillar.number}
                        </span>
                        <h3 className="text-[15px] font-semibold text-[#111214] group-hover:text-amber-900 transition-colors">
                          {pillar.title}
                        </h3>
                      </div>

                      <span className="text-stone-500 group-hover:text-[#111214] transition-colors shrink-0">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`mission-panel-${pillar.number}`}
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
                              : { duration: 0.22, ease: "easeOut" }
                          }
                          className="overflow-hidden"
                        >
                          <p className="pl-8 sm:pl-9 pb-5 pr-8 text-sm sm:text-[15px] text-stone-600 leading-relaxed max-w-xl">
                            {pillar.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
