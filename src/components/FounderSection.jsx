"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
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
  const [portraitStatus, setPortraitStatus] = useState(
    founderMessage.portraitUrl ? "loading" : "error"
  );
  const [modalOpen, setModalOpen] = useState(false);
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

  useEffect(() => {
    if (!modalOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const initials = getInitials(founderMessage.name);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="founder"
        className="scroll-mt-16 bg-[#F5F6F8] py-16 lg:py-20 border-b border-zinc-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
            }
            className="max-w-6xl mx-auto bg-white border border-zinc-200 rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            {/* Left: Quote + Attribution */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-700">
                04 / Founder&apos;s Message
              </p>

              <blockquote className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E0F12] max-w-2xl leading-snug">
                &ldquo;{founderMessage.quote}&rdquo;
              </blockquote>

              <div className="mt-5 flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-full overflow-hidden border border-zinc-200 bg-[#0E0F12] flex items-center justify-center shrink-0">
                  {founderMessage.portraitUrl && (
                    <img
                      ref={imgRef}
                      src={founderMessage.portraitUrl}
                      alt={founderMessage.name}
                      onLoad={() => setPortraitStatus("loaded")}
                      onError={() => setPortraitStatus("error")}
                      className={
                        portraitStatus === "loaded"
                          ? "h-full w-full object-cover object-top"
                          : "hidden"
                      }
                    />
                  )}
                  {portraitStatus !== "loaded" && (
                    <span className="font-display text-xs font-bold text-amber-400">
                      {initials}
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#0E0F12]">
                    {founderMessage.name}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {founderMessage.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Reading Modal Button */}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="bg-[#0E0F12] hover:bg-zinc-800 text-white h-11 px-5 rounded-md text-sm font-medium inline-flex items-center gap-2 shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12] focus-visible:ring-offset-2"
            >
              <span>Read Founder&apos;s Letter</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Founder's Letter Reading Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }
              }
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-[#0E0F12]/50"
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="founder-letter-modal-title"
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 6 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative z-10 max-w-2xl w-full bg-white rounded-2xl p-8 sm:p-10 shadow-2xl border border-zinc-200 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close founder letter modal"
                className="absolute top-5 right-5 h-9 w-9 rounded-md bg-[#F5F6F8] hover:bg-zinc-200/80 text-[#0E0F12] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-700">
                A Message from the Founder
              </p>

              <h3
                id="founder-letter-modal-title"
                className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E0F12] leading-snug pr-8"
              >
                &ldquo;{founderMessage.quote}&rdquo;
              </h3>

              <div className="mt-6 space-y-4 text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                {founderMessage.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-zinc-200 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base text-[#0E0F12]">
                    {founderMessage.name}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {founderMessage.role} &middot; {companyInfo.name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="bg-[#0E0F12] hover:bg-zinc-800 text-white h-10 px-5 rounded-md text-xs font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
