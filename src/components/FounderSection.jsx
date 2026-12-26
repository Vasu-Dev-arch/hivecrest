"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { companyInfo, founderMessage } from "@/data/siteContent";
import {
  MaskHeading,
  ParallaxFrame,
  RevealItem,
  SectionBridge,
  StaggerChild,
  StaggerGroup,
  VIEWPORT,
} from "@/components/MotionPrimitives";

function getInitials(fullName) {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function FounderSection() {
  const [portraitStatus, setPortraitStatus] = useState(
    founderMessage.portraitUrl ? "loading" : "error"
  );
  const imgRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (
      founderMessage.portraitUrl &&
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setPortraitStatus("loaded");
    }
  }, []);

  const initials = getInitials(founderMessage.name);

  return (
    <section
      id="founder"
      className="scroll-mt-[72px] relative bg-[#F6F3EC] py-20 lg:py-24 border-b border-[#E5DFD3] overflow-x-clip"
    >
      <SectionBridge />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FDFCFA] border border-[#E5DFD3] rounded-2xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Dedicated Founder Photo Frame */}
          <div className="lg:col-span-4">
            <ParallaxFrame offset={18}>
              <div className="aspect-[4/5] rounded-xl overflow-hidden border border-[#E5DFD3] bg-[#12110F] relative">
                {/* To use a local founder portrait later, place the image at public/founder.jpg and set founderMessage.portraitUrl to "/founder.jpg" in src/data/siteContent.js (or pass "/founder.jpg" as src below). */}
                {founderMessage.portraitUrl && (
                  <img
                    ref={imgRef}
                    src={founderMessage.portraitUrl}
                    alt={founderMessage.name}
                    onLoad={() => setPortraitStatus("loaded")}
                    onError={() => setPortraitStatus("error")}
                    className={
                      portraitStatus === "loaded"
                        ? "w-full h-full object-cover object-top"
                        : "hidden"
                    }
                  />
                )}

                {portraitStatus !== "loaded" && (
                  <div className="w-full h-full bg-gradient-to-b from-[#1E1B16] to-[#12110F] p-6 flex flex-col justify-between border border-[#D4A642]/20">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E2B959]">
                      FOUNDER &amp; CEO
                    </p>

                    <div className="flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full border border-[#D4A642]/40 bg-[#12110F] flex items-center justify-center font-display text-2xl font-bold text-[#E2B959]">
                        {initials}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <p className="font-display text-sm font-semibold text-white">
                        {founderMessage.name}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-400">
                        Hivecrest Technologies Pvt. Ltd.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </ParallaxFrame>
          </div>

          {/* Right Column: Direct Founder Message */}
          <div className="lg:col-span-8">
            <RevealItem>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8761A]">
                04 / FOUNDER&apos;S MESSAGE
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
                  : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
              }
              className="mt-3 h-[2px] w-16 origin-left bg-gradient-to-r from-[#E2B959] via-[#A8761A] to-[#12110F]"
            />

            <blockquote className="relative mt-4 pl-5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141210] leading-snug">
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={VIEWPORT}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
                }
                className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#C99B3B] origin-top"
              />
              <MaskHeading delay={0.06}>
                <span>&ldquo;{founderMessage.quote}&rdquo;</span>
              </MaskHeading>
            </blockquote>

            <StaggerGroup
              stagger={0.07}
              delayChildren={0.1}
              className="mt-6 space-y-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#4A463F]"
            >
              {founderMessage.paragraphs.map((paragraph) => (
                <StaggerChild key={paragraph.slice(0, 32)} y={14}>
                  <p>{paragraph}</p>
                </StaggerChild>
              ))}
            </StaggerGroup>

            <RevealItem delay={0.16}>
              <div className="mt-8 pt-5 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base text-[#141210]">
                    {founderMessage.name}
                  </p>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#A8761A] mt-0.5">
                    {founderMessage.role}
                  </p>
                </div>
                <p className="text-xs text-[#6B655B]">{companyInfo.name}</p>
              </div>
            </RevealItem>
          </div>
        </div>
      </div>
    </section>
  );
}
