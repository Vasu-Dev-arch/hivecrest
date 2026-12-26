"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { partnerMeta, partnerProducts } from "@/data/partnerProducts";

function PreviewVisualStage({ item }) {
  const [imgStatus, setImgStatus] = useState(
    item.image ? "loading" : "fallback"
  );
  const imgRef = useRef(null);

  useEffect(() => {
    if (
      item.image &&
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setImgStatus("loaded");
    }
  }, [item.image]);

  const showImage = Boolean(item.image) && imgStatus === "loaded";

  return (
    <div className="border-b border-line bg-stone overflow-hidden">
      {item.image && (
        <img
          ref={imgRef}
          src={item.image}
          alt={`${item.name} preview`}
          onLoad={() => setImgStatus("loaded")}
          onError={() => setImgStatus("error")}
          className={
            showImage
              ? "block w-full max-h-[340px] object-contain p-4 bg-canvas"
              : "hidden"
          }
        />
      )}

      {!showImage && (
        <div className="flex aspect-[16/10] flex-col justify-end p-8 bg-stone">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
            {item.domain}
          </p>
          <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink leading-tight">
            {item.name}
          </p>
        </div>
      )}
    </div>
  );
}

function PreviewPanel({ item }) {
  return (
    <div>
      <PreviewVisualStage key={item.name} item={item} />

      <div className="p-6 md:p-7 bg-canvas">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
          {item.domain}
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ink">
          {item.name}
        </h2>
        <p className="mt-3 text-sm leading-6 text-body">{item.summary}</p>

        <div className="mt-6 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-body">
            {partnerMeta.partnerName}
          </span>
          <Link
            href="/?product=collaboration#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-gold-text transition-colors shrink-0"
          >
            <span>Enquire</span>
            <ArrowRight className="h-4 w-4 text-gold-text" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PartnerCatalog() {
  const [active, setActive] = useState(0);
  const currentItem = partnerProducts[active] || partnerProducts[0];

  return (
    <div className="grid grid-cols-1 gap-x-8 lg:grid-cols-12 items-start">
      {/* Left Column: 11-Product Ledger */}
      <div className="lg:col-span-6">
        <ul className="border-t border-line">
          {partnerProducts.map((p, i) => {
            const isSelected = i === active;
            return (
              <li key={p.name} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`w-full px-4 py-4 text-left transition-colors flex items-baseline justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink ${
                    isSelected ? "bg-stone" : "hover:bg-stone/50"
                  }`}
                >
                  <span className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 tabular-nums ${
                        isSelected ? "text-gold-text font-medium" : "text-body/70"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-base font-medium text-ink">
                        {p.name}
                      </span>
                      <span className="block text-sm text-body mt-0.5">
                        {p.domain}
                      </span>
                    </span>
                  </span>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-opacity ${
                      isSelected ? "opacity-100 text-gold-text" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isSelected && (
                  <div className="border-t border-line bg-canvas p-4 lg:hidden">
                    <div className="overflow-clip rounded-md border border-line">
                      <PreviewPanel item={p} />
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right Column: Sticky Desktop Preview Panel */}
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-24 overflow-clip rounded-[10px] border border-line bg-canvas">
          <PreviewPanel item={currentItem} />
        </div>
      </div>
    </div>
  );
}
