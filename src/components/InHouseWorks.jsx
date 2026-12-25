"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Headset,
  Hospital,
  Minus,
  Plus,
  Truck,
} from "lucide-react";
import { inHouseProducts } from "@/data/siteContent";

const platformIcons = {
  Truck,
  Headset,
  Hospital,
};

const shortTabNames = {
  "fleet-management": "Fleet Management",
  "service-desk": "Service Desk",
  hims: "HIMS",
};

export default function InHouseWorks() {
  const [activeId, setActiveId] = useState(inHouseProducts[0].id);
  const [openModuleIdx, setOpenModuleIdx] = useState(0);
  const [panelTab, setPanelTab] = useState("overview");
  const prefersReducedMotion = useReducedMotion();

  const selectPlatform = (nextId) => {
    setActiveId(nextId);
    setOpenModuleIdx(0);
    setPanelTab("overview");
  };

  useEffect(() => {
    const handlePlatformSelect = (event) => {
      const nextId = event.detail?.id;
      if (nextId && inHouseProducts.some((item) => item.id === nextId)) {
        setActiveId(nextId);
        setOpenModuleIdx(0);
        setPanelTab("overview");
      }
    };

    window.addEventListener("hivecrest:select-platform", handlePlatformSelect);
    return () => {
      window.removeEventListener(
        "hivecrest:select-platform",
        handlePlatformSelect
      );
    };
  }, []);

  const activeProduct =
    inHouseProducts.find((item) => item.id === activeId) || inHouseProducts[0];
  const ActiveIcon = platformIcons[activeProduct.iconName] || Truck;

  return (
    <section
      id="works"
      className="scroll-mt-16 bg-[#111214] text-stone-100 py-20 lg:py-28 border-y border-stone-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.3, ease: "easeOut" }
          }
          className="max-w-3xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-400/90">
            In-House Enterprise Platforms
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mt-2">
            Our Works
          </h2>
          <p className="mt-3 text-base text-stone-400 leading-relaxed max-w-2xl">
            Proprietary software platforms engineered in-house for fleet
            operations, automotive service centres, and hospital administration.
          </p>
        </motion.div>

        {/* Platform Selector Tabs */}
        <div
          role="tablist"
          aria-label="In-house enterprise platforms"
          className="mt-8 grid sm:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-lg overflow-hidden"
        >
          {inHouseProducts.map((product) => {
            const Icon = platformIcons[product.iconName] || Truck;
            const isActive = product.id === activeProduct.id;
            const label = shortTabNames[product.id] || product.name;

            return (
              <button
                key={product.id}
                type="button"
                role="tab"
                id={`tab-${product.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${product.id}`}
                onClick={() => selectPlatform(product.id)}
                className={`flex items-center justify-between gap-3 px-5 py-4 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400/70 border-b-2 ${
                  isActive
                    ? "bg-[#1C1D21] text-white border-b-amber-400"
                    : "bg-[#111214] text-stone-400 hover:bg-[#16171A] hover:text-stone-200 border-b-transparent"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-amber-400" : "text-stone-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium truncate">{label}</span>
                </span>
                <span
                  className={`font-mono text-[11px] tabular-nums shrink-0 ${
                    isActive ? "text-amber-300" : "text-stone-500"
                  }`}
                >
                  {String(product.moduleCount).padStart(2, "0")} Modules
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact 12-Col Spec Sheet */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id}
            role="tabpanel"
            id={`panel-${activeProduct.id}`}
            aria-labelledby={`tab-${activeProduct.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: "easeOut" }
            }
            className="mt-10 grid lg:grid-cols-12 gap-10 items-start"
          >
            {/* Left: Click-to-Expand Module Index */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-stone-300">
                  Platform Architecture
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                  Click any module to inspect
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {activeProduct.modules.map((mod, idx) => {
                  const isOpen = openModuleIdx === idx;
                  const code = String(idx + 1).padStart(2, "0");

                  return (
                    <div key={mod.title}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`module-panel-${activeProduct.id}-${code}`}
                        onClick={() =>
                          setOpenModuleIdx((prev) => (prev === idx ? -1 : idx))
                        }
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded-sm"
                      >
                        <span className="flex items-baseline gap-4 min-w-0">
                          <span
                            className={`font-mono text-xs tabular-nums shrink-0 ${
                              isOpen ? "text-amber-400" : "text-stone-500"
                            }`}
                          >
                            {code}
                          </span>
                          <span
                            className={`text-[15px] font-medium transition-colors ${
                              isOpen
                                ? "text-white"
                                : "text-stone-300 group-hover:text-white"
                            }`}
                          >
                            {mod.title}
                          </span>
                        </span>

                        <span className="text-stone-400 group-hover:text-white transition-colors shrink-0">
                          {isOpen ? (
                            <Minus className="h-4 w-4 text-amber-400" aria-hidden="true" />
                          ) : (
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`module-panel-${activeProduct.id}-${code}`}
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
                                : { duration: 0.2, ease: "easeOut" }
                            }
                            className="overflow-hidden"
                          >
                            <p className="pl-8 pb-5 pr-8 text-sm text-stone-400 leading-relaxed max-w-xl">
                              {mod.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Sticky Tabbed Summary & Business Value Panel */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#16171A] border border-white/10 rounded-xl p-6 sm:p-7">
              {/* Internal 2-Tab Switch */}
              <div
                role="tablist"
                aria-label="Platform details view"
                className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#111214] border border-white/10"
              >
                {[
                  { id: "overview", label: "Overview" },
                  { id: "value", label: "Business Value" },
                ].map((tab) => {
                  const selected = panelTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setPanelTab(tab.id)}
                      className={`rounded-md py-2 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 ${
                        selected
                          ? "bg-[#1C1D21] text-white border border-white/10"
                          : "text-stone-400 hover:text-stone-200 border border-transparent"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Panel Content */}
              <div className="mt-6 min-h-[220px]">
                <AnimatePresence mode="wait">
                  {panelTab === "overview" ? (
                    <motion.div
                      key="overview"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.16, ease: "easeOut" }
                      }
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-md border border-amber-400/25 bg-amber-500/10 text-amber-300 flex items-center justify-center shrink-0">
                          <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-400">
                          {activeProduct.moduleCount} Core Modules
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                        {activeProduct.name}
                      </h3>

                      <p className="mt-2 font-serif italic text-xl text-amber-300 leading-snug">
                        {activeProduct.tagline}
                      </p>

                      <p className="mt-4 text-sm text-stone-400 leading-relaxed">
                        {activeProduct.summary}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="value"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.16, ease: "easeOut" }
                      }
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-400">
                        {activeProduct.shortName} Outcomes
                      </p>
                      <ul className="mt-4 space-y-3.5">
                        {activeProduct.businessValue.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-stone-200 leading-relaxed"
                          >
                            <Check
                              className="h-4 w-4 text-amber-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Action */}
              <a
                href="#contact"
                className="mt-6 w-full bg-amber-400 hover:bg-amber-300 text-[#111214] font-semibold text-sm h-11 rounded-md inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#16171A]"
              >
                <span>Request Platform Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
