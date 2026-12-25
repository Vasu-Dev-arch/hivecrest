"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { companyInfo, founderMessage } from "@/data/siteContent";

function getInitials(fullName) {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function FounderSection() {
  const [status, setStatus] = useState(
    founderMessage.portraitUrl ? "loading" : "error"
  );
  const [letterOpen, setLetterOpen] = useState(false);
  const imgRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (
      founderMessage.portraitUrl &&
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setStatus("loaded");
    }
  }, []);

  const initials = getInitials(founderMessage.name);

  return (
    <section
      id="founder"
      className="scroll-mt-16 bg-[#F2EFE9] py-20 lg:py-24 border-b border-stone-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Bulletproof Portrait / Editorial Monogram Frame */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.3, ease: "easeOut" }
          }
          className="md:col-span-4"
        >
          {founderMessage.portraitUrl && (
            <img
              ref={imgRef}
              src={founderMessage.portraitUrl}
              alt={founderMessage.name}
              onLoad={() => setStatus("loaded")}
              onError={() => setStatus("error")}
              className={
                status === "loaded"
                  ? "w-full aspect-[4/5] object-cover object-top rounded-xl border border-stone-300 shadow-[0_12px_30px_rgba(17,18,20,0.08)]"
                  : "hidden"
              }
            />
          )}

          {status !== "loaded" && (
            <div className="aspect-[4/5] bg-[#111214] rounded-xl p-6 flex flex-col justify-between border border-stone-800 text-stone-100 shadow-[0_12px_30px_rgba(17,18,20,0.12)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-400/90">
                Founder &amp; CEO
              </p>

              <div className="my-auto flex items-center justify-center">
                <span className="font-serif italic text-6xl text-stone-100/90 tracking-tight select-none">
                  {initials}
                </span>
              </div>

              <div>
                <div
                  className="w-8 h-px bg-amber-400/60 mb-3"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-white">
                  {founderMessage.name}
                </p>
                <p className="text-xs text-stone-400 mt-0.5">
                  {companyInfo.shortName}
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Right: Pull-Quote & Click-to-Read Full Letter */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.3, delay: 0.05, ease: "easeOut" }
          }
          className="md:col-span-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-800">
            Leadership Note
          </p>

          <blockquote className="mt-4 font-serif italic text-3xl sm:text-4xl leading-[1.18] text-[#111214]">
            &ldquo;{founderMessage.quote}&rdquo;
          </blockquote>

          <p className="mt-4 text-sm font-semibold text-[#111214]">
            {founderMessage.name}{" "}
            <span className="text-stone-500 font-normal">
              &mdash; {founderMessage.role}
            </span>
          </p>

          <button
            type="button"
            aria-expanded={letterOpen}
            aria-controls="founder-full-letter"
            onClick={() => setLetterOpen((prev) => !prev)}
            className="mt-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] bg-white hover:bg-stone-100 text-[#111214] border border-stone-300 px-4 py-2.5 rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
          >
            <span>
              {letterOpen ? "Hide Full Message" : "Read Founder's Full Message"}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                letterOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {letterOpen && (
              <motion.div
                id="founder-full-letter"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, height: 0 }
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
                    : { duration: 0.25, ease: "easeOut" }
                }
                className="overflow-hidden"
              >
                <div className="mt-6 pt-6 border-t border-stone-300/80 space-y-4 text-[15px] leading-relaxed text-stone-700">
                  {founderMessage.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setLetterOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-stone-600 hover:text-[#111214] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50 rounded-sm"
                    >
                      <span>Close Message</span>
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
