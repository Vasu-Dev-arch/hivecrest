"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Headset,
  Hospital,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { companyInfo, inHouseProducts } from "@/data/siteContent";

const productIcons = {
  Truck,
  Headset,
  Hospital,
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const cleanTagline = companyInfo.tagline.replace(/\s+\./g, ".").trim();
  const firstSentenceAbout =
    companyInfo.about.match(/^[^.!?]+[.!?]/)?.[0]?.trim() || companyInfo.about;

  const handleSelectPlatform = (id) => {
    window.dispatchEvent(
      new CustomEvent("hivecrest:select-platform", { detail: { id } })
    );
    document
      .getElementById("works")
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <section className="bg-[#FCFBF9] border-b border-stone-200/90 py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Core Positioning, CTAs & Official Recognition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
            }
            className="lg:col-span-7"
          >
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">
              <span
                className="w-6 h-[2px] bg-amber-600 rounded-full shrink-0"
                aria-hidden="true"
              />
              <span>HIVECREST TECHNOLOGIES PRIVATE LIMITED</span>
            </p>

            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.025em] text-slate-900 leading-[1.08] max-w-xl">
              {cleanTagline}
            </h1>

            <p className="mt-6 text-base sm:text-[17px] font-normal text-slate-600 leading-[1.7] max-w-xl">
              {firstSentenceAbout}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#works"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.14)] transition-all group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFBF9]"
              >
                <span>Explore Our Platforms</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-white hover:bg-stone-50 text-slate-900 text-sm font-semibold border border-stone-300 hover:border-stone-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFBF9]"
              >
                Partner With Us
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-stone-200/90 flex flex-wrap items-center gap-3">
              {companyInfo.credentials[0] && (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-stone-200/90 text-xs font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                  <ShieldCheck
                    className="w-3.5 h-3.5 text-amber-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{companyInfo.credentials[0].label}</span>
                </span>
              )}
              {companyInfo.credentials[1] && (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-stone-200/90 text-xs font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                  <Building2
                    className="w-3.5 h-3.5 text-amber-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{companyInfo.credentials[1].label}</span>
                </span>
              )}
            </div>
          </motion.div>

          {/* Right Column: Tactile Flagship Directory Shell */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }
            }
            className="lg:col-span-5"
          >
            <div className="bg-stone-100/80 border border-stone-200/90 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              {/* Structured Header Bar */}
              <div className="px-5 py-3.5 bg-white/80 border-b border-stone-200/90 flex items-center justify-between gap-2">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700">
                  FLAGSHIP ENTERPRISE PLATFORMS
                </h2>
                <span className="text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200/80 rounded px-2 py-0.5 whitespace-nowrap">
                  In-House Suite
                </span>
              </div>

              {/* 3 Interactive Platform Cards */}
              <div className="p-3.5 space-y-2.5">
                {inHouseProducts.map((product) => {
                  const Icon = productIcons[product.iconName] || Truck;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleSelectPlatform(product.id)}
                      className="w-full text-left bg-white border border-stone-200/90 hover:border-amber-600/50 hover:shadow-[0_2px_8px_rgba(15,23,42,0.06)] rounded-xl p-4 transition-all duration-200 group flex items-start gap-3.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/40"
                    >
                      <div className="w-10 h-10 rounded-lg bg-amber-50/90 border border-amber-200/70 text-amber-700 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber-100/70 transition-colors">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[15px] font-semibold text-slate-900 leading-snug group-hover:text-amber-900 transition-colors">
                            {product.name}
                          </h3>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-[11px] font-semibold tabular-nums text-amber-800 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md whitespace-nowrap">
                              {product.moduleCount} Modules
                            </span>
                            <ChevronRight
                              className="w-4 h-4 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition-all"
                              aria-hidden="true"
                            />
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                          {product.heroDescription}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Structured Directory Footer */}
              <div className="px-5 py-3.5 bg-white/70 border-t border-stone-200/90">
                <a
                  href="#collaboration"
                  className="flex items-center justify-between gap-2 text-xs font-medium text-slate-700 hover:text-amber-800 transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/40 rounded-sm"
                >
                  <span>
                    Plus 11 collaborative enterprise products across 7 domains
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 shrink-0 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
