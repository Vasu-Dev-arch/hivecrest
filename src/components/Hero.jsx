"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, Building2 } from "lucide-react";
import { companyInfo } from "@/data/siteContent";

const EASE = [0.22, 1, 0.36, 1];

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
    <div className="flex items-center gap-3">
      <img
        ref={imgRef}
        src={badgeUrl}
        alt={label}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={
          status === "loaded"
            ? "h-10 w-auto object-contain mix-blend-multiply shrink-0"
            : "hidden"
        }
      />
      {status !== "loaded" && (
        <FallbackIcon
          className="h-5 w-5 text-gold shrink-0"
          aria-hidden="true"
        />
      )}
      <span className="text-xs font-medium text-body">{label}</span>
    </div>
  );
}

const headlineLines = [
  "Turning your problems",
  "into remarkable",
  "solutions.",
];

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const firstSentenceAbout =
    companyInfo.about.match(/^[^.!?]+[.!?]/)?.[0]?.trim() || companyInfo.about;

  return (
    <section className="bg-canvas border-b border-line pt-20 pb-14 lg:pt-24 lg:pb-14">
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10">
        {/* Headline */}
        <div className="lg:col-span-10">
          <h1 className="font-display text-[clamp(2.5rem,6.4vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
            {headlineLines.map((line, i) => (
              <motion.span
                key={line}
                className={i === 0 ? "block md:whitespace-nowrap" : "block"}
                initial={prefersReduced ? false : { y: 24, opacity: 0 }}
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
        </div>

        {/* Lead Copy, CTAs & Official Recognition */}
        <motion.div
          className="lg:col-span-8"
          initial={prefersReduced ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.5, delay: 0.35, ease: EASE }
          }
        >
          <p className="text-lg leading-8 text-body max-w-[56ch]">
            {firstSentenceAbout}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white hover:bg-raised transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Explore Platforms</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-ink underline underline-offset-4 hover:text-gold-text transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            {companyInfo.credentials.map((credential, index) => (
              <RecognitionBadge
                key={credential.label}
                label={credential.label}
                badgeUrl={credential.badgeUrl}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
