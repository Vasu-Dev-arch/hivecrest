"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  Building2,
  Car,
  ChevronRight,
  GraduationCap,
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

function SpotlightVisual({ product }) {
  const [imgStatus, setImgStatus] = useState(
    product.image ? "loading" : "fallback"
  );
  const imgRef = useRef(null);
  const DomainIcon = domainIcons[product.domainId] || Building2;

  useEffect(() => {
    if (
      product.image &&
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setImgStatus("loaded");
    }
  }, [product.image]);

  const titleParts = product.name.split(/\s*[–—-]\s*/);
  const displayTitle = titleParts[0] || product.name;
  const displaySubtitle = titleParts[1] || product.domainName;

  const showRealImage = Boolean(product.image) && imgStatus === "loaded";

  return (
    <div
      className={`aspect-[16/10] border-b border-stone-200 relative flex items-center justify-center overflow-hidden ${
        showRealImage ? "bg-[#F2EFE9] p-6" : "bg-[#111214] p-6 sm:p-8"
      }`}
    >
      {product.image && (
        <img
          ref={imgRef}
          src={product.image}
          alt={product.name}
          onLoad={() => setImgStatus("loaded")}
          onError={() => setImgStatus("error")}
          className={
            showRealImage
              ? "max-h-full max-w-full object-contain rounded-lg shadow-sm border border-stone-200/80"
              : "hidden"
          }
        />
      )}

      {!showRealImage && (
        <div className="relative w-full h-full flex flex-col justify-between text-stone-100">
          {/* Corner Monospace Coordinates */}
          <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
            <span>GJ GLOBAL / {product.shortDomain.toUpperCase()}</span>
            <span className="text-amber-400/80">SPEC</span>
          </div>

          {/* Centered Architectural Emblem + Editorial Title */}
          <div className="flex flex-col items-center text-center gap-4 my-auto py-4">
            <div className="h-14 w-14 rounded-xl border border-amber-400/25 bg-amber-500/10 text-amber-300 flex items-center justify-center">
              <DomainIcon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif italic text-3xl sm:text-4xl text-stone-100 leading-tight">
                {displayTitle}
              </p>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-stone-400">
                {displaySubtitle}
              </p>
            </div>
          </div>

          {/* Bottom Hairline Coordinate */}
          <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500 border-t border-white/10 pt-3">
            <span>Partner Suite</span>
            <span>{product.domainName}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GjCollaboration() {
  const prefersReducedMotion = useReducedMotion();

  const allProducts = useMemo(
    () =>
      gjGlobalPortfolio.domains.flatMap((domain) =>
        domain.products.map((product) => ({
          ...product,
          id: `${domain.id}::${product.name}`,
          domainId: domain.id,
          domainName: domain.name,
          shortDomain: shortDomainLabels[domain.id] || domain.name,
        }))
      ),
    []
  );

  const [selectedDomain, setSelectedDomain] = useState("all");
  const [activeProductId, setActiveProductId] = useState(
    allProducts[0]?.id || ""
  );

  const visibleProducts = useMemo(
    () =>
      selectedDomain === "all"
        ? allProducts
        : allProducts.filter((item) => item.domainId === selectedDomain),
    [allProducts, selectedDomain]
  );

  const activeProduct =
    visibleProducts.find((item) => item.id === activeProductId) ||
    visibleProducts[0];

  const handleFilterChange = (domainId) => {
    setSelectedDomain(domainId);
    const nextList =
      domainId === "all"
        ? allProducts
        : allProducts.filter((item) => item.domainId === domainId);
    if (nextList[0]) {
      setActiveProductId(nextList[0].id);
    }
  };

  return (
    <section
      id="collaboration"
      className="scroll-mt-16 bg-[#F9F8F5] py-20 lg:py-28 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.3, ease: "easeOut" }
          }
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-800">
              Development Collaboration &middot; GJ Global IT Ventures
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111214] mt-2">
              Collaborative{" "}
              <span className="font-serif italic font-normal">
                Product Suite
              </span>
            </h2>
          </div>

          <p className="text-sm text-stone-600 leading-relaxed max-w-md">
            {gjGlobalPortfolio.disclaimer}
          </p>
        </motion.div>

        {/* Compact Domain Filter Bar */}
        <div
          role="group"
          aria-label="Filter collaborative product suite by domain"
          className="mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => handleFilterChange("all")}
            aria-pressed={selectedDomain === "all"}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50 ${
              selectedDomain === "all"
                ? "bg-[#111214] text-[#F9F8F5] border border-[#111214]"
                : "bg-white text-stone-600 border border-stone-200 hover:border-stone-400 hover:text-[#111214]"
            }`}
          >
            All ({allProducts.length})
          </button>

          {gjGlobalPortfolio.domains.map((domain) => {
            const isSelected = selectedDomain === domain.id;
            const shortLabel = shortDomainLabels[domain.id] || domain.name;

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => handleFilterChange(domain.id)}
                aria-pressed={isSelected}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50 ${
                  isSelected
                    ? "bg-[#111214] text-[#F9F8F5] border border-[#111214]"
                    : "bg-white text-stone-600 border border-stone-200 hover:border-stone-400 hover:text-[#111214]"
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>

        {/* Interactive Master-Detail Split */}
        <div className="mt-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Compact Clickable Product Directory */}
          <div className="lg:col-span-5">
            <div
              role="listbox"
              aria-label="GJ Global products"
              className="bg-white border border-stone-200 rounded-xl divide-y divide-stone-200 overflow-hidden"
            >
              {visibleProducts.map((product) => {
                const isActive = product.id === activeProduct?.id;

                return (
                  <button
                    key={product.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => setActiveProductId(product.id)}
                    className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer border-l-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-600/50 ${
                      isActive
                        ? "bg-stone-100/90 border-l-amber-700 text-[#111214]"
                        : "bg-white border-l-transparent text-stone-700 hover:bg-stone-50"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold truncate">
                        {product.name}
                      </p>
                      <p className="font-mono text-[11px] text-stone-500 mt-0.5 truncate">
                        {product.shortDomain}
                      </p>
                    </div>

                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isActive
                          ? "text-amber-800 translate-x-0.5"
                          : "text-stone-400"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Live Product Spotlight Panel */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            {activeProduct && (
              <div className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-[0_8px_30px_rgba(17,18,20,0.05)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -4 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.2, ease: "easeOut" }
                    }
                  >
                    <SpotlightVisual product={activeProduct} />

                    <div className="p-6 sm:p-7">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-amber-800">
                        {activeProduct.domainName}
                      </p>
                      <h3 className="text-2xl font-semibold text-[#111214] mt-1.5 tracking-tight">
                        {activeProduct.name}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-stone-600 mt-3">
                        {activeProduct.summary}
                      </p>

                      <div className="mt-5 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-stone-500">
                        <span>Partner: GJ Global IT Ventures</span>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-[#111214] hover:text-amber-800 font-medium transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
                        >
                          <span>Enquire</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
