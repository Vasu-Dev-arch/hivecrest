"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Headset, Hospital, Truck } from "lucide-react";
import { companyInfo, inHouseProducts } from "@/data/siteContent";

const productIcons = {
  Truck,
  Headset,
  Hospital,
};

export default function Hero() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Positioning & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
              HIVECREST TECHNOLOGIES PRIVATE LIMITED
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
              {companyInfo.tagline}
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              {companyInfo.about}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#works"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Explore Our Platforms
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Partner With Us
              </a>
            </div>

            <div className="pt-4 border-t border-slate-200 max-w-xl">
              <p className="text-xs font-medium text-slate-500">
                DPIIT – Recognised Startup &nbsp;&middot;&nbsp; Incubated at iTNT Hub
              </p>
            </div>
          </motion.div>

          {/* Right Column: Flagship Enterprise Platforms Directory */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-700">
                  Flagship Enterprise Platforms
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  In-House Suite
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {inHouseProducts.map((product) => {
                  const Icon = productIcons[product.iconName] || Truck;
                  return (
                    <a
                      key={product.id}
                      href="#works"
                      className="group flex items-start gap-3.5 bg-white border border-slate-200 hover:border-amber-500/60 rounded-lg p-4 transition-colors"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-slate-900 leading-snug group-hover:text-amber-700 transition-colors">
                            {product.name}
                          </h3>
                          <ChevronRight
                            className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-amber-700 transition-colors mt-0.5"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 text-xs font-medium text-amber-700">
                          {product.moduleCount} Modules
                        </p>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {product.heroDescription}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              <a
                href="#collaboration"
                className="group mt-4 pt-4 border-t border-slate-200 flex items-center justify-between gap-2 text-xs font-medium text-slate-600 hover:text-amber-700 transition-colors"
              >
                <span>
                  Plus 11 collaborative enterprise products across 7 domains
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-amber-700 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
