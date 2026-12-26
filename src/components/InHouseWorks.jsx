"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
import {
  MaskHeading,
  RevealItem,
  SectionBridge,
  VIEWPORT,
} from "@/components/MotionPrimitives";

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

const moduleSlideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir * 18 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir * -14 }),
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
  const [moduleDir, setModuleDir] = useState(1);
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [drawerProductId, setDrawerProductId] = useState(null);
  const [drawerTab, setDrawerTab] = useState("modules");
  const prefersReducedMotion = useReducedMotion();

  const activeProduct =
    inHouseProducts.find((item) => item.id === activeId) || inHouseProducts[0];
  const activeModule =
    activeProduct.modules[moduleIdx] || activeProduct.modules[0];

  const handleSelectPlatform = (id) => {
    setActiveId(id);
    setModuleDir(1);
    setModuleIdx(0);
    setSummaryExpanded(false);
  };

  const openDrawer = (id, tab = "modules") => {
    setActiveId(id);
    setModuleDir(1);
    setModuleIdx(0);
    setDrawerProductId(id);
    setDrawerTab(tab);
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
    <>
      <section
        id="works"
        className="scroll-mt-[72px] relative bg-[#FDFCFA] py-20 lg:py-28 border-b border-[#E5DFD3] overflow-x-clip"
      >
        <SectionBridge />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-2xl">
            <RevealItem>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8761A]">
                01 / In-House Flagship Platforms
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
            <MaskHeading delay={0.05} className="mt-4">
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#141210] leading-[1.06]">
                Built in-house for mission-critical scale.
              </h2>
            </MaskHeading>
          </div>

          {/* Animated 3-Tab Selector Bar */}
          <RevealItem delay={0.12}>
            <div
              role="tablist"
              aria-label="Select in-house platform"
              className="mt-8 inline-flex flex-wrap p-1 bg-[#F6F3EC] border border-[#E5DFD3] rounded-lg gap-1"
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
                    className={`relative px-4 py-2.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] ${
                      isSelected
                        ? "text-white"
                        : "text-[#57524A] hover:text-[#141210]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="works-active-tab"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-[#12110F] pointer-events-none"
                        aria-hidden="true"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-4 w-4 ${
                        isSelected ? "text-[#E2B959]" : "text-[#6B655B]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">
                      {shortTabNames[product.id] || product.shortName}
                    </span>
                    <span
                      className={`relative z-10 font-mono text-[11px] tabular-nums ${
                        isSelected ? "text-stone-300" : "text-[#7A746A]"
                      }`}
                    >
                      ({product.moduleCount} Modules)
                    </span>
                  </button>
                );
              })}
            </div>
          </RevealItem>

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
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141210] tracking-tight">
                  {activeProduct.name}
                </h3>

                <p className="mt-2 text-base font-medium text-[#A8761A]">
                  {activeProduct.tagline}
                </p>

                <p
                  className={`mt-4 text-sm sm:text-[15px] leading-relaxed text-[#57524A] ${
                    summaryExpanded ? "" : "line-clamp-3"
                  }`}
                >
                  {activeProduct.summary}
                </p>

                <button
                  type="button"
                  onClick={() => setSummaryExpanded((prev) => !prev)}
                  className="text-xs font-mono uppercase tracking-wider text-[#A8761A] hover:text-[#7D5710] mt-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] rounded-sm"
                >
                  {summaryExpanded ? "Show less" : "Read more"}
                </button>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDrawer(activeProduct.id)}
                    className="bg-[#12110F] hover:bg-[#221F1A] text-white h-11 px-5 rounded-md text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDFCFA]"
                  >
                    <span>Open Full Spec &amp; Business Value</span>
                    <ArrowRight className="h-4 w-4 text-[#E2B959]" aria-hidden="true" />
                  </button>

                  <a
                    href="#contact"
                    className="border border-[#D8D0C1] hover:border-[#12110F] text-[#141210] bg-[#FDFCFA] h-11 px-5 rounded-md text-sm font-medium inline-flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDFCFA]"
                  >
                    Request Demo
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Module Matrix + Live Reader */}
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B655B]">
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
                        onClick={() => {
                          setModuleDir(idx >= moduleIdx ? 1 : -1);
                          setModuleIdx(idx);
                        }}
                        className={`px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] ${
                          isSelected
                            ? "bg-[#12110F] text-white"
                            : "bg-[#F6F3EC] text-[#4A463F] border border-[#E5DFD3] hover:bg-[#FBF6EA] hover:border-[#D4A642]/50"
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isSelected ? "text-[#E2B959]" : "text-[#A8761A]"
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
                <div className="mt-5 bg-[#F6F3EC] border border-[#E5DFD3] rounded-xl p-6 min-h-[155px] flex flex-col justify-between">
                  <div>
                    {/* Top Metadata Bar */}
                    <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#E5DFD3]">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#A8761A] font-medium tabular-nums">
                        MODULE {String(moduleIdx + 1).padStart(2, "0")} /{" "}
                        {String(activeProduct.moduleCount).padStart(2, "0")}
                      </span>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          aria-label="Previous module"
                          onClick={() => {
                            setModuleDir(-1);
                            setModuleIdx(
                              (prev) =>
                                (prev - 1 + activeProduct.modules.length) %
                                activeProduct.modules.length
                            );
                          }}
                          className="h-8 w-8 rounded-md bg-[#FDFCFA] border border-[#D8D0C1] hover:border-[#12110F] text-[#4A463F] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next module"
                          onClick={() => {
                            setModuleDir(1);
                            setModuleIdx(
                              (prev) =>
                                (prev + 1) % activeProduct.modules.length
                            );
                          }}
                          className="h-8 w-8 rounded-md bg-[#FDFCFA] border border-[#D8D0C1] hover:border-[#12110F] text-[#4A463F] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-hidden">
                      <AnimatePresence mode="wait" custom={moduleDir}>
                        <motion.div
                          key={`${activeProduct.id}-${moduleIdx}`}
                          custom={moduleDir}
                          variants={moduleSlideVariants}
                          initial={prefersReducedMotion ? false : "enter"}
                          animate="center"
                          exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                          }
                        >
                          <h4 className="font-display text-lg font-bold text-[#141210]">
                            {activeModule.title}
                          </h4>

                          <p className="mt-2.5 text-sm text-[#57524A] leading-relaxed">
                            {activeModule.description}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Bottom Shortcut to Business Value Tab */}
                  <div className="mt-5 pt-3 border-t border-[#E5DFD3]">
                    <button
                      type="button"
                      onClick={() => openDrawer(activeProduct.id, "value")}
                      className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#4A463F] hover:text-[#A8761A] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] rounded-sm"
                    >
                      <span>See Business Value &amp; Full Architecture</span>
                      <span
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    </button>
                  </div>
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
              className="fixed inset-0 bg-[#12110F]/55"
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
                  : { type: "spring", stiffness: 340, damping: 34 }
              }
              className="relative z-10 w-full max-w-2xl bg-[#FDFCFA] shadow-2xl border-l border-[#E5DFD3] flex flex-col h-full"
            >
              {/* Sticky Header */}
              <div className="shrink-0 px-6 sm:px-8 pt-6 pb-5 border-b border-[#E5DFD3] bg-[#FDFCFA]">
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
                              ? "bg-[#12110F] text-white"
                              : "bg-[#F6F3EC] text-[#57524A] border border-[#E5DFD3] hover:bg-[#EAE4D8] hover:text-[#141210]"
                          }`}
                        >
                          <Icon
                            className={`h-3.5 w-3.5 ${
                              isCurrent ? "text-[#E2B959]" : "text-[#6B655B]"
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
                    className="h-9 w-9 rounded-md bg-[#F6F3EC] border border-[#E5DFD3] hover:bg-[#EAE4D8] text-[#4A463F] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h3
                  id="drawer-platform-title"
                  className="mt-5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141210]"
                >
                  {drawerProduct.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A8761A]">
                  {drawerProduct.tagline}
                </p>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#57524A]">
                  {drawerProduct.summary}
                </p>

                {/* Modules vs Business Value Inner Tabs */}
                <div
                  role="tablist"
                  aria-label="Specification view"
                  className="inline-flex p-1 rounded-lg bg-[#F6F3EC] border border-[#E5DFD3] gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={drawerTab === "modules"}
                    onClick={() => setDrawerTab("modules")}
                    className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      drawerTab === "modules"
                        ? "bg-[#FDFCFA] text-[#141210] shadow-xs border border-[#E5DFD3]"
                        : "text-[#57524A] hover:text-[#141210]"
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
                        ? "bg-[#FDFCFA] text-[#141210] shadow-xs border border-[#E5DFD3]"
                        : "text-[#57524A] hover:text-[#141210]"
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
                          className="rounded-xl bg-[#F6F3EC] border border-[#E5DFD3] p-4 sm:p-5"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs font-medium text-[#A8761A] tabular-nums">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <h4 className="font-display text-base font-semibold text-[#141210]">
                              {mod.title}
                            </h4>
                          </div>
                          <p className="mt-2 text-sm text-[#57524A] leading-relaxed">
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
                      className="rounded-xl bg-[#F6F3EC] border border-[#E5DFD3] p-5 sm:p-6"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B655B] mb-4">
                        Why Organizations Choose {drawerProduct.shortName}
                      </p>
                      <ul className="space-y-3.5">
                        {drawerProduct.businessValue.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-[#141210] leading-relaxed"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-[#A8761A] shrink-0 mt-0.5"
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
              <div className="shrink-0 px-6 sm:px-8 py-4 border-t border-[#E5DFD3] bg-[#FDFCFA] flex items-center justify-between gap-4">
                <span className="hidden sm:inline font-mono text-[11px] text-[#6B655B]">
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
                  className="w-full sm:w-auto bg-[#12110F] hover:bg-[#221F1A] text-white h-11 px-6 rounded-md text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F]"
                >
                  <span>Discuss This Platform &rarr;</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
