"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Building2,
  Car,
  GraduationCap,
  ShoppingBag,
  Users,
  Wrench,
  X,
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

function ModalStageVisual({ product }) {
  const [status, setStatus] = useState(product.image ? "loading" : "fallback");
  const imgRef = useRef(null);
  const DomainIcon = domainIcons[product.domainId] || Building2;

  useEffect(() => {
    if (
      product.image &&
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setStatus("loaded");
    }
  }, [product.image]);

  const showImage = Boolean(product.image) && status === "loaded";

  return (
    <div
      className={`border-b border-zinc-200 p-6 sm:p-8 flex items-center justify-center min-h-[230px] ${
        showImage ? "bg-[#F5F6F8]" : "bg-[#0E0F12] bg-fine-grid"
      }`}
    >
      {product.image && (
        <img
          ref={imgRef}
          src={product.image}
          alt={product.name}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={
            showImage
              ? "max-h-[300px] w-auto max-w-full object-contain rounded-lg shadow-sm border border-zinc-200/80"
              : "hidden"
          }
        />
      )}

      {!showImage && (
        <div className="w-full max-w-md border border-white/10 bg-[#14161A] rounded-xl p-6 text-center flex flex-col items-center gap-3 text-white">
          <div className="h-11 w-11 rounded-lg border border-amber-400/25 bg-amber-400/10 text-amber-400 flex items-center justify-center">
            <DomainIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-display text-lg font-semibold text-white leading-snug">
            {product.name}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
            GJ Global Enterprise Portfolio &middot; {product.shortDomain}
          </span>
        </div>
      )}
    </div>
  );
}

export default function GjCollaboration() {
  const [selectedDomain, setSelectedDomain] = useState("all");
  const [modalProduct, setModalProduct] = useState(null);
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

  const visibleProducts = useMemo(
    () =>
      selectedDomain === "all"
        ? allProducts
        : allProducts.filter((item) => item.domainId === selectedDomain),
    [allProducts, selectedDomain]
  );

  useEffect(() => {
    if (!modalProduct) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setModalProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalProduct]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="collaboration"
        className="scroll-mt-16 bg-[#F5F6F8] py-20 lg:py-28 border-b border-zinc-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
            }
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-700">
                02 / Development Collaboration &middot; GJ Global IT Ventures
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0E0F12]">
                11 enterprise products across 7 domains.
              </h2>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed max-w-md">
              {gjGlobalPortfolio.disclaimer}
            </p>
          </motion.div>

          {/* Animated Domain Filter Tabs */}
          <div
            role="group"
            aria-label="Filter GJ Global products by domain"
            className="mt-8 flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              onClick={() => setSelectedDomain("all")}
              aria-pressed={selectedDomain === "all"}
              className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                selectedDomain === "all"
                  ? "bg-[#0E0F12] text-white"
                  : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400 hover:text-[#0E0F12]"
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
                  onClick={() => setSelectedDomain(domain.id)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#0E0F12] text-white"
                      : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400 hover:text-[#0E0F12]"
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>

          {/* Compact 2-Column Architectural Index */}
          <div className="mt-8 grid md:grid-cols-2 border-t border-l border-zinc-200 bg-white rounded-xl overflow-hidden">
            {visibleProducts.map((product, index) => (
              <button
                key={product.id}
                type="button"
                onClick={() => setModalProduct(product)}
                className="p-5 border-r border-b border-zinc-200 hover:bg-[#F5F6F8] transition-colors flex items-center justify-between gap-4 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E0F12]"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="font-mono text-xs text-zinc-400 group-hover:text-amber-600 transition-colors tabular-nums pt-0.5 shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-[15px] text-[#0E0F12] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {product.shortDomain}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 group-hover:text-[#0E0F12] transition-colors">
                    Inspect
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-zinc-400 group-hover:text-[#0E0F12] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}

            {visibleProducts.length % 2 === 1 && (
              <div
                aria-hidden="true"
                className="hidden md:flex items-center justify-between p-5 border-r border-b border-zinc-200 bg-[#F5F6F8]/40 text-xs font-mono text-zinc-400"
              >
                <span>GJ Global IT Ventures Partner Catalog</span>
                <span>{visibleProducts.length} shown</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Product Showcase Modal */}
      <AnimatePresence>
        {modalProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }
              }
              onClick={() => setModalProduct(null)}
              className="fixed inset-0 bg-[#0E0F12]/50"
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="gj-product-modal-title"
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
              className="relative z-10 max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 max-h-[90vh] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                aria-label="Close product modal"
                className="absolute top-4 right-4 z-20 h-9 w-9 rounded-md bg-white/95 border border-zinc-200 hover:bg-zinc-100 text-[#0E0F12] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="overflow-y-auto">
                <ModalStageVisual
                  key={modalProduct.id}
                  product={modalProduct}
                />

                <div className="p-6 sm:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-700">
                    {modalProduct.domainName}
                  </p>
                  <h3
                    id="gj-product-modal-title"
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0E0F12]"
                  >
                    {modalProduct.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                    {modalProduct.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-zinc-500">
                      Partner: {gjGlobalPortfolio.partnerName}
                    </span>
                    <a
                      href="#contact"
                      onClick={() => {
                        setModalProduct(null);
                        setTimeout(() => {
                          document.getElementById("contact")?.scrollIntoView({
                            behavior: prefersReducedMotion ? "auto" : "smooth",
                          });
                        }, 80);
                      }}
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-[#0E0F12] hover:bg-zinc-800 text-white text-sm font-medium transition-colors"
                    >
                      <span>Enquire About Product</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
