"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BellRing,
  Building2,
  Car,
  GraduationCap,
  Handshake,
  ShoppingBag,
  Users,
  Wrench,
} from "lucide-react";
import { gjGlobalPortfolio } from "@/data/siteContent";

const shortDomainLabels = {
  "education-management": "Education",
  "hr-workforce-management": "HR & Workforce",
  "retail-commerce": "Retail & Commerce",
  "asset-facility-management": "Asset & Facility",
  automotive: "Automotive",
  "smart-parking": "Smart Parking",
  "hospitality-guest-services": "Hospitality & Guest Services",
};

const domainIcons = {
  "education-management": GraduationCap,
  "hr-workforce-management": Users,
  "retail-commerce": ShoppingBag,
  "asset-facility-management": Building2,
  automotive: Wrench,
  "smart-parking": Car,
  "hospitality-guest-services": BellRing,
};

function PortfolioCard({ product }) {
  const [imgFailed, setImgFailed] = useState(false);
  const DomainIcon = domainIcons[product.domainId] || Building2;
  const showImage = Boolean(product.image) && !imgFailed;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-sm transition-all"
    >
      {/* Top Visual Preview */}
      <div className="h-44 bg-slate-100 border-b border-slate-200 relative overflow-hidden">
        {showImage ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-xs">
              <DomainIcon
                className="h-6 w-6 text-amber-700"
                aria-hidden="true"
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              {product.domainName}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
          {product.domainName}
        </p>
        <h3 className="text-lg font-bold text-slate-900 mt-1 leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed mt-2">
          {product.summary}
        </p>
      </div>
    </motion.article>
  );
}

export default function GjCollaboration() {
  const [selectedDomain, setSelectedDomain] = useState("all");

  const allProducts = useMemo(
    () =>
      gjGlobalPortfolio.domains.flatMap((domain) =>
        domain.products.map((product) => ({
          ...product,
          domainId: domain.id,
          domainName: domain.name,
        }))
      ),
    []
  );

  const visibleProducts =
    selectedDomain === "all"
      ? allProducts
      : allProducts.filter((item) => item.domainId === selectedDomain);

  return (
    <section
      id="collaboration"
      className="scroll-mt-16 bg-slate-50 border-t border-slate-200 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Partner Context */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="grid lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
              DEVELOPMENT COLLABORATION
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              GJ Global Product Portfolio
            </h2>
            <p className="mt-2 text-base font-medium text-slate-700">
              {gjGlobalPortfolio.sectionTitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-slate-700">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-50 border border-amber-200 text-amber-700">
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                </div>
                <span>Partner: {gjGlobalPortfolio.partnerName}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {gjGlobalPortfolio.disclaimer}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Interactive Domain Filter Bar */}
        <div
          role="group"
          aria-label="Filter GJ Global portfolio by domain"
          className="mt-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedDomain("all")}
            aria-pressed={selectedDomain === "all"}
            className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              selectedDomain === "all"
                ? "bg-slate-900 text-white border border-slate-900"
                : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
            }`}
          >
            All Domains ({allProducts.length})
          </button>

          {gjGlobalPortfolio.domains.map((domain) => {
            const isSelected = selectedDomain === domain.id;
            const shortLabel = shortDomainLabels[domain.id] || domain.name;

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setSelectedDomain(domain.id)}
                aria-pressed={isSelected}
                className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 text-white border border-slate-900"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {shortLabel} ({domain.products.length})
              </button>
            );
          })}
        </div>

        {/* Responsive Product Card Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product) => (
              <PortfolioCard
                key={`${product.domainId}-${product.name}`}
                product={product}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
