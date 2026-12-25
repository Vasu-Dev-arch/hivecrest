"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Headset,
  Hospital,
  Truck,
} from "lucide-react";
import { inHouseProducts } from "@/data/siteContent";

const platformIcons = {
  Truck,
  Headset,
  Hospital,
};

export default function InHouseWorks() {
  const [activeId, setActiveId] = useState(inHouseProducts[0].id);

  useEffect(() => {
    const handlePlatformSelect = (event) => {
      const nextId = event.detail?.id;
      if (nextId && inHouseProducts.some((item) => item.id === nextId)) {
        setActiveId(nextId);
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
      className="scroll-mt-16 bg-white border-t border-slate-200 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
            IN-HOUSE FLAGSHIP PLATFORMS
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Our Works — Enterprise Software Platforms
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            Explore Hivecrest&apos;s proprietary, in-house platforms engineered
            for fleet operations, automotive service intelligence, and hospital
            management.
          </p>
        </motion.div>

        {/* Interactive 3-Platform Segmented Selector */}
        <div
          role="tablist"
          aria-label="In-house flagship platforms"
          className="mt-10 grid sm:grid-cols-3 gap-3"
        >
          {inHouseProducts.map((product) => {
            const Icon = platformIcons[product.iconName] || Truck;
            const isActive = product.id === activeProduct.id;

            return (
              <button
                key={product.id}
                type="button"
                role="tab"
                id={`tab-${product.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${product.id}`}
                onClick={() => setActiveId(product.id)}
                className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-slate-900 text-white border border-slate-900 shadow-xs"
                    : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isActive
                        ? "bg-amber-600 border-amber-600 text-white"
                        : "bg-amber-50 border-amber-200 text-amber-700"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold leading-snug truncate">
                    {product.id === "hims"
                      ? "Hospital Information Management (HIMS)"
                      : product.name}
                  </span>
                </div>

                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${
                    isActive
                      ? "bg-slate-800 text-amber-300 border border-slate-700"
                      : "bg-white text-slate-600 border border-slate-200"
                  }`}
                >
                  {product.moduleCount} Modules
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Platform Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id}
            role="tabpanel"
            id={`panel-${activeProduct.id}`}
            aria-labelledby={`tab-${activeProduct.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mt-8"
          >
            {/* Platform Header Bar */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex items-start gap-4 max-w-4xl">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200 text-amber-700">
                    <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                      {activeProduct.name}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-amber-700">
                      {activeProduct.tagline}
                    </p>
                  </div>
                </div>

                <span className="self-start shrink-0 inline-flex items-center rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 text-xs font-semibold">
                  {activeProduct.moduleCount} Core Modules
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
                {activeProduct.summary}
              </p>
            </div>

            {/* Asymmetric 2-Column Content Split */}
            <div className="grid lg:grid-cols-12 gap-8 mt-8 items-start">
              {/* Left Column: All Core Modules */}
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-700">
                    Key Modules &amp; Capabilities
                  </h4>
                  <span className="text-xs font-medium text-slate-500">
                    Showing all {activeProduct.modules.length} modules
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {activeProduct.modules.map((mod, idx) => (
                    <div
                      key={mod.title}
                      className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xs font-semibold tracking-wider text-amber-700">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h5 className="text-base font-semibold text-slate-900 leading-snug">
                          {mod.title}
                        </h5>
                      </div>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {mod.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Sticky Business Value Panel */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-slate-50 border border-slate-200 border-t-4 border-t-amber-600 rounded-xl p-6 h-fit">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
                  Business Value
                </p>
                <h4 className="mt-1.5 text-xl font-bold text-slate-900">
                  Why Organizations Choose {activeProduct.shortName}
                </h4>

                <ul className="mt-5 space-y-3.5">
                  {activeProduct.businessValue.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2
                        className="h-4.5 w-4.5 shrink-0 text-amber-700 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-200">
                  <a
                    href="#contact"
                    className="flex w-full items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
                  >
                    Discuss This Platform
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </aside>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
