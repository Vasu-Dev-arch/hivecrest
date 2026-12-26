"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
import {
  MaskHeading,
  RevealItem,
  SectionBridge,
  VIEWPORT,
} from "@/components/MotionPrimitives";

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
      className={`border-b border-[#E5DFD3] p-6 sm:p-8 flex items-center justify-center min-h-[230px] ${
        showImage ? "bg-[#F6F3EC]" : "bg-[#12110F] bg-fine-grid"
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
              ? "max-h-[300px] w-auto max-w-full object-contain rounded-lg shadow-sm border border-[#E5DFD3]"
              : "hidden"
          }
        />
      )}

      {!showImage && (
        <div className="w-full max-w-md border border-[#D4A642]/20 bg-[#1A1815] rounded-xl p-6 text-center flex flex-col items-center gap-3 text-stone-100">
          <div className="h-11 w-11 rounded-lg border border-[#D4A642]/30 bg-[#D4A642]/10 text-[#E2B959] flex items-center justify-center">
            <DomainIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-display text-lg font-semibold text-white leading-snug">
            {product.name}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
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
    <>
      <section
        id="collaboration"
        className="scroll-mt-[72px] relative bg-[#F6F3EC] py-20 lg:py-28 border-b border-[#E5DFD3] overflow-x-clip"
      >
        <SectionBridge />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Clean Single-Column Header */}
          <div className="max-w-3xl">
            <RevealItem>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8761A]">
                02 / DEVELOPMENT COLLABORATION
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
                11 enterprise products across 7 domains.
              </h2>
            </MaskHeading>
            <RevealItem delay={0.08}>
              <p className="mt-2 text-sm text-[#57524A]">
                Built in partnership with GJ Global IT Ventures Pvt. Ltd. &mdash;
                presented separately from Hivecrest&apos;s in-house platforms.
              </p>
            </RevealItem>
          </div>

          {/* Domain Filter Tabs */}
          <RevealItem delay={0.12}>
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
                    ? "bg-[#12110F] text-white"
                    : "bg-[#FDFCFA] text-[#57524A] border border-[#E5DFD3] hover:border-[#A8761A]/60 hover:text-[#141210]"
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
                        ? "bg-[#12110F] text-white"
                        : "bg-[#FDFCFA] text-[#57524A] border border-[#E5DFD3] hover:border-[#A8761A]/60 hover:text-[#141210]"
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </RevealItem>

          {/* Compact 2-Column Architectural Index */}
          <motion.div
            layout
            className="relative mt-8 grid md:grid-cols-2 border-t border-l border-[#E5DFD3] bg-[#FDFCFA] rounded-xl overflow-hidden"
          >
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((product, index) => (
                <motion.button
                  layout
                  key={product.id}
                  type="button"
                  onClick={() => setModalProduct(product)}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="relative p-5 border-r border-b border-[#E5DFD3] hover:bg-[#FBF6EA] transition-colors flex items-center justify-between gap-4 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#12110F]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 inset-y-0 w-[2px] bg-[#A8761A] origin-top scale-y-0 group-hover:scale-y-100 group-focus-visible:scale-y-100 transition-transform duration-200 ease-out"
                  />
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="font-mono text-xs text-stone-400 group-hover:text-[#A8761A] transition-colors tabular-nums pt-0.5 shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-[15px] text-[#141210] leading-snug">
                        {product.name}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#6B655B]">
                        {product.shortDomain}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 group-hover:text-[#141210] transition-colors">
                      Inspect
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-stone-400 group-hover:text-[#A8761A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </motion.button>
              ))}

              {visibleProducts.length % 2 !== 0 && (
                <motion.a
                  layout
                  key="custom-enterprise-cta"
                  href="#contact"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="bg-[#12110F] text-white p-5 border-r border-b border-white/10 flex items-center justify-between gap-4 hover:bg-[#1A1815] transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E2B959]"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E2B959]">
                      CUSTOM ENTERPRISE BUILD
                    </p>
                    <p className="font-display font-semibold text-[15px] text-white mt-0.5 leading-snug">
                      Need a custom domain platform?
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#E2B959] group-hover:translate-x-0.5 transition-transform shrink-0 whitespace-nowrap">
                    Discuss &rarr;
                  </span>
                </motion.a>
              )}
            </AnimatePresence>
          </motion.div>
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
              className="fixed inset-0 bg-[#12110F]/60"
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="gj-product-modal-title"
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 6 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative z-10 max-w-2xl w-full bg-[#FDFCFA] rounded-2xl overflow-hidden shadow-2xl border border-[#E5DFD3] max-h-[90vh] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                aria-label="Close product modal"
                className="absolute top-4 right-4 z-20 h-9 w-9 rounded-md bg-[#FDFCFA] border border-[#E5DFD3] hover:bg-[#F6F3EC] text-[#141210] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="overflow-y-auto">
                <ModalStageVisual
                  key={modalProduct.id}
                  product={modalProduct}
                />

                <div className="p-6 sm:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8761A]">
                    {modalProduct.domainName}
                  </p>
                  <h3
                    id="gj-product-modal-title"
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141210]"
                  >
                    {modalProduct.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#57524A]">
                    {modalProduct.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-[#6B655B]">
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
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-[#12110F] hover:bg-[#221F1A] text-white text-sm font-medium transition-colors"
                    >
                      <span>Enquire About Product</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#E2B959]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
