"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Building2 } from "lucide-react";
import { companyInfo, visionMission } from "@/data/siteContent";
import {
  MaskHeading,
  RevealItem,
  ScrollCurtainBand,
  StaggerChild,
  StaggerGroup,
  VIEWPORT,
} from "@/components/MotionPrimitives";

const trimmedMissionPillars = [
  {
    number: "01",
    title: "Transformative Products",
    description:
      "Redefining how modern businesses operate, innovate, and scale.",
  },
  {
    number: "02",
    title: "Accessible Intelligence",
    description:
      "Bringing practical, intelligent technologies to organisations of every size.",
  },
  {
    number: "03",
    title: "Continuous Innovation",
    description:
      "Driving forward-thinking solutions through research and engineering excellence.",
  },
  {
    number: "04",
    title: "Lasting Customer Value",
    description:
      "Delivering scalable, reliable, and future-ready enterprise platforms.",
  },
  {
    number: "05",
    title: "Global Tech Ecosystem",
    description:
      "Building competitive technology that creates lasting economic and societal impact.",
  },
];

function CredentialRow({ label, badgeUrl, index }) {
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
    <div className="bg-[#1A1815] border border-white/10 rounded-xl p-3 flex items-center gap-3.5">
      <div className="w-20 h-9 bg-white rounded-md px-2 py-1 flex items-center justify-center shrink-0">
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
            className="h-4 w-4 text-[#A8761A]"
            aria-hidden="true"
          />
        )}
      </div>
      <span className="text-xs sm:text-sm font-medium text-stone-200 leading-snug">
        {label}
      </span>
    </div>
  );
}

export default function AboutVision() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-[72px] relative bg-[#F6F3EC] overflow-x-clip"
    >
      <ScrollCurtainBand className="bg-[#12110F] text-stone-100 py-20 lg:py-28 border-y border-[#D4A642]/20">
        <div
          id="vision"
          className="scroll-mt-[72px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Vision & Official Recognition */}
          <div className="lg:col-span-5">
            <RevealItem>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2B959]">
                03 / VISION &amp; MISSION
              </p>
            </RevealItem>
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
              }
              className="mt-3 h-[2px] w-16 origin-left bg-gradient-to-r from-[#E2B959] to-transparent"
            />

            <RevealItem delay={0.08}>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
                OUR VISION
              </p>
            </RevealItem>
            <MaskHeading delay={0.1} className="mt-3">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold tracking-[-0.025em] leading-[1.2] text-white">
                {visionMission.vision}
              </h2>
            </MaskHeading>

            {/* Recognition Strip */}
            <StaggerGroup
              stagger={0.08}
              delayChildren={0.12}
              className="mt-8 pt-6 border-t border-white/10 space-y-3"
            >
              {companyInfo.credentials.map((credential, index) => (
                <StaggerChild key={credential.label} y={14}>
                  <CredentialRow
                    label={credential.label}
                    badgeUrl={credential.badgeUrl}
                    index={index}
                  />
                </StaggerChild>
              ))}
            </StaggerGroup>
          </div>

          {/* Right Column: All 5 Mission Pillars Visible Directly */}
          <div className="lg:col-span-7">
            <RevealItem>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400 mb-4">
                OUR MISSION &mdash; FIVE PILLARS
              </p>
            </RevealItem>

            <StaggerGroup
              as="ol"
              stagger={0.08}
              delayChildren={0.06}
              className="divide-y divide-white/10 border-y border-white/10"
            >
              {trimmedMissionPillars.map((pillar) => (
                <StaggerChild
                  key={pillar.number}
                  as="li"
                  x={-12}
                  y={0}
                  className="py-5 flex items-start gap-5"
                >
                  <span className="font-mono text-xs text-[#E2B959] tabular-nums pt-0.5 shrink-0">
                    {pillar.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-semibold text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerChild>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </ScrollCurtainBand>
    </section>
  );
}
