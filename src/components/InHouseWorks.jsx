"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Headset,
  Hospital,
  Truck,
  X,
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

function matchPlatformId(text) {
  const normalized = (text || "").toLowerCase();
  if (normalized.includes("fleet")) return "fleet-management";
  if (normalized.includes("service desk")) return "service-desk";
  if (normalized.includes("hims") || normalized.includes("hospital")) {
    return "hims";
  }
  return null;
}

export default function InHouseWorks() {
  const [activeId, setActiveId] = useState(inHouseProducts[0].id);
  const [moduleIdx, setModuleIdx] = useState(0);
  const [drawerProductId, setDrawerProductId] = useState(null);
  const [drawerTab, setDrawerTab] = useState("modules");
  const prefersReducedMotion = useReducedMotion();

  const activeProduct =
    inHouseProducts.find((item) => item.id === activeId) || inHouseProducts[0];
  const activeModule =
    activeProduct.modules[moduleIdx] || activeProduct.modules[0];

  const handleSelectPlatform = (id) => {
    setActiveId(id);
    setModuleIdx(0);
  };

  const openDrawer = (id) => {
    setActiveId(id);
    setModuleIdx(0);
    setDrawerProductId(id);
    setDrawerTab("modules");
  };

  const closeDrawer = () => {
    setDrawerProductId(null);
  };

  useEffect(() => {
    const handleOpenPlatform = (event) => {
      const id = event.detail?.id;
      if (id && inHouseProducts.some((item) => item.id === id)) {
        openDrawer(id);
      }
    };

    const handleFooterLinkClick = (event) => {
      const anchor = event.target.closest?.('footer a[href="#works"]');
      if (!anchor) return;
      const matched = matchPlatformId(anchor.textContent);
      if (matched) {
        openDrawer(matched);
      }
    };

    window.addEventListener("hivecrest:open-platform", handleOpenPlatform);
    document.addEventListener("click", handleFooterLinkClick);
    return () => {
      window.removeEventListener("hivecrest:open-platform", handleOpenPlatform);
      document.removeEventListener("click", handleFooterLinkClick);
    };
  }, []);

  useEffect(() => {
    if (!drawerProductId) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerProductId]);

  const drawerProduct = inHouseProducts.find(
    (item) => item.id === drawerProductId
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="works"
        className="scroll-mt-16 bg-white py-20 lg:py-28 border-b border-zinc-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
            }
            className="max-w-2xl"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-700">
              01 / In-House Flagship Platforms
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0E0F12] leading-[1.06]">
              Built in-house for mission-critical scale.
            </h2>
          </motion.div>

          {/* Animated 3-Tab Selector Bar */}
          <div
            role="tablist"
            aria-label="Select in-house platform"
            className="mt-8 inline-flex flex-wrap p-1 bg-[#F5F6F8] border border-zinc-200 rounded-lg gap-1"
          >
            {inHouseProducts.map((product) => {
              const isSelected = product.id === activeProduct.id;
              const Icon = platformIcons[product.iconName] || Truck;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectPlatform(product.id)}
                  className={`relative px-4 py-2.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12] ${
                    isSelected
                      ? "text-white"
                      : "text-zinc-600 hover:text-[#0E0F12]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="works-active-tab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-[#0E0F12] pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-4 w-4 ${
                      isSelected ? "text-amber-400" : "text-zinc-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">
                    {shortTabNames[product.id] || product.shortName}
                  </span>
                  <span
                    className={`relative z-10 font-mono text-[11px] tabular-nums ${
                      isSelected ? "text-zinc-300" : "text-zinc-400"
                    }`}
                  >
                    ({product.moduleCount} Modules)
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Compact Split */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
              }
              className="mt-10 grid lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Platform Summary & Actions */}
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0E0F12] tracking-tight">
                  {activeProduct.name}
                </h3>

                <p className="mt-2 text-base font-medium text-amber-700">
                  {activeProduct.tagline}
                </p>

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                  {activeProduct.summary}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDrawer(activeProduct.id)}
                    className="bg-[#0E0F12] hover:bg-zinc-800 text-white h-11 px-5 rounded-md text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12] focus-visible:ring-offset-2"
                  >
                    <span>Open Full Spec &amp; Business Value</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#contact"
                    className="border border-zinc-300 hover:border-[#0E0F12] text-[#0E0F12] h-11 px-5 rounded-md text-sm font-medium inline-flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12] focus-visible:ring-offset-2"
                  >
                    Request Demo
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Module Matrix + Live Reader */}
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  Click Any Module to Inspect
                </p>

                {/* Numbered Module Chips */}
                <div
                  role="tablist"
                  aria-label={`${activeProduct.name} modules`}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {activeProduct.modules.map((mod, idx) => {
                    const isSelected = idx === moduleIdx;
                    return (
                      <button
                        key={mod.title}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setModuleIdx(idx)}
                        className={`px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12] ${
                          isSelected
                            ? "bg-[#0E0F12] text-white"
                            : "bg-[#F5F6F8] text-zinc-700 hover:bg-zinc-200/80"
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isSelected ? "text-amber-400" : "text-amber-700"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{mod.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Single Focused Module Reader Card */}
                <div className="mt-5 bg-[#F5F6F8] border border-zinc-200 rounded-xl p-6 min-h-[155px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeProduct.id}-${moduleIdx}`}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.18, ease: [0.16, 1, 0.3, 1] }
                      }
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-amber-700 tabular-nums">
                            Module {String(moduleIdx + 1).padStart(2, "0")} /{" "}
                            {String(activeProduct.moduleCount).padStart(2, "0")}
                          </span>
                          <h4 className="mt-1 font-display text-lg font-bold text-[#0E0F12]">
                            {activeModule.title}
                          </h4>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            aria-label="Previous module"
                            onClick={() =>
                              setModuleIdx(
                                (prev) =>
                                  (prev - 1 + activeProduct.modules.length) %
                                  activeProduct.modules.length
                              )
                            }
                            className="h-8 w-8 rounded-md bg-white border border-zinc-200 hover:border-[#0E0F12] text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next module"
                            onClick={() =>
                              setModuleIdx(
                                (prev) =>
                                  (prev + 1) % activeProduct.modules.length
                              )
                            }
                            className="h-8 w-8 rounded-md bg-white border border-zinc-200 hover:border-[#0E0F12] text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                        {activeModule.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Slide-Over Full Spec Inspector Drawer */}
      <AnimatePresence>
        {drawerProduct && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }
              }
              onClick={closeDrawer}
              className="fixed inset-0 bg-[#0E0F12]/45"
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="drawer-platform-title"
              initial={prefersReducedMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative z-10 w-full max-w-2xl bg-white shadow-2xl border-l border-zinc-200 flex flex-col h-full"
            >
              {/* Sticky Header */}
              <div className="shrink-0 px-6 sm:px-8 pt-6 pb-5 border-b border-zinc-200 bg-white">
                <div className="flex items-start justify-between gap-4">
                  {/* Platform Switcher Tabs */}
                  <div className="flex flex-wrap gap-1.5">
                    {inHouseProducts.map((item) => {
                      const isCurrent = item.id === drawerProduct.id;
                      const Icon = platformIcons[item.iconName] || Truck;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setDrawerProductId(item.id);
                            setActiveId(item.id);
                            setModuleIdx(0);
                            setDrawerTab("modules");
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                            isCurrent
                              ? "bg-[#0E0F12] text-white"
                              : "bg-[#F5F6F8] text-zinc-600 hover:bg-zinc-200/80 hover:text-[#0E0F12]"
                          }`}
                        >
                          <Icon
                            className={`h-3.5 w-3.5 ${
                              isCurrent ? "text-amber-400" : "text-zinc-500"
                            }`}
                            aria-hidden="true"
                          />
                          <span>
                            {shortTabNames[item.id] || item.shortName}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close specification drawer"
                    className="h-9 w-9 rounded-md bg-[#F5F6F8] hover:bg-zinc-200/80 text-zinc-700 flex items-center justify-center shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h3
                  id="drawer-platform-title"
                  className="mt-5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E0F12]"
                >
                  {drawerProduct.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-amber-700">
                  {drawerProduct.tagline}
                </p>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
                <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                  {drawerProduct.summary}
                </p>

                {/* Modules vs Business Value Inner Tabs */}
                <div
                  role="tablist"
                  aria-label="Specification view"
                  className="inline-flex p-1 rounded-lg bg-[#F5F6F8] border border-zinc-200 gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={drawerTab === "modules"}
                    onClick={() => setDrawerTab("modules")}
                    className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      drawerTab === "modules"
                        ? "bg-white text-[#0E0F12] shadow-xs"
                        : "text-zinc-600 hover:text-[#0E0F12]"
                    }`}
                  >
                    Modules ({drawerProduct.moduleCount})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={drawerTab === "value"}
                    onClick={() => setDrawerTab("value")}
                    className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      drawerTab === "value"
                        ? "bg-white text-[#0E0F12] shadow-xs"
                        : "text-zinc-600 hover:text-[#0E0F12]"
                    }`}
                  >
                    Business Value ({drawerProduct.businessValue.length})
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {drawerTab === "modules" ? (
                    <motion.div
                      key={`${drawerProduct.id}-modules`}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.18, ease: [0.16, 1, 0.3, 1] }
                      }
                      className="space-y-3"
                    >
                      {drawerProduct.modules.map((mod, idx) => (
                        <div
                          key={mod.title}
                          className="rounded-xl bg-[#F5F6F8] border border-zinc-200 p-4 sm:p-5"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs font-medium text-amber-700 tabular-nums">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <h4 className="font-display text-base font-semibold text-[#0E0F12]">
                              {mod.title}
                            </h4>
                          </div>
                          <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                            {mod.description}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`${drawerProduct.id}-value`}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.18, ease: [0.16, 1, 0.3, 1] }
                      }
                      className="rounded-xl bg-[#F5F6F8] border border-zinc-200 p-5 sm:p-6"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-4">
                        Why Organizations Choose {drawerProduct.shortName}
                      </p>
                      <ul className="space-y-3.5">
                        {drawerProduct.businessValue.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-zinc-800 leading-relaxed"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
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

              {/* Sticky Footer */}
              <div className="shrink-0 px-6 sm:px-8 py-4 border-t border-zinc-200 bg-white flex items-center justify-between gap-4">
                <span className="hidden sm:inline font-mono text-[11px] text-zinc-500">
                  {drawerProduct.moduleCount} Modules &middot; Hivecrest In-House
                </span>
                <a
                  href="#contact"
                  onClick={() => {
                    closeDrawer();
                    setTimeout(() => {
                      document.getElementById("contact")?.scrollIntoView({
                        behavior: prefersReducedMotion ? "auto" : "smooth",
                      });
                    }, 80);
                  }}
                  className="w-full sm:w-auto bg-[#0E0F12] hover:bg-zinc-800 text-white h-11 px-6 rounded-md text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12]"
                >
                  <span>Discuss This Platform &rarr;</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
