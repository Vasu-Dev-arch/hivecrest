"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Car,
  ConciergeBell,
  GraduationCap,
  Layers,
  Package,
  Users,
  Wrench,
} from "lucide-react";
import {
  featuredPartnerProducts,
  partnerMeta,
  partnerProducts,
} from "@/data/partnerProducts";
import Rise from "@/components/Rise";

const domainIconMap = {
  "Education Management": GraduationCap,
  "HR & Workforce Management": Users,
  "Asset & Facility Management": Package,
  Automotive: Wrench,
  "Smart Parking": Car,
  "Hospitality & Guest Services": ConciergeBell,
};

export default function PartnerSolutions() {
  const scrollerRef = useRef(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    el.style.scrollSnapType = "none";
    el.style.scrollBehavior = "auto";
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const el = scrollerRef.current;
    if (!el) return;

    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragRef.current.moved = true;
    }
    el.scrollLeft = dragRef.current.startScrollLeft - dx;
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    const el = scrollerRef.current;
    dragRef.current.active = false;
    if (el) {
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "";
    }
    // Clear moved on next tick so onClickCapture still sees drag state.
    if (dragRef.current.moved) {
      requestAnimationFrame(() => {
        dragRef.current.moved = false;
      });
    }
  };

  const handleClickCapture = (e) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const scrollByAmount = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 380, behavior: "smooth" });
  };

  return (
    <section
      id="collaboration"
      className="scroll-mt-[72px] border-t border-line bg-stone pt-20 pb-24 lg:pt-24 lg:pb-32 overflow-x-clip"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 text-center">
        <Rise>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
            Partner Solutions
          </h2>
          <p className="mt-3 mx-auto text-[17px] leading-7 font-normal text-body max-w-[58ch]">
            Developed in collaboration with {partnerMeta.partnerName},
            presented separately from Hivecrest&apos;s in-house products.
          </p>
        </Rise>
      </div>

      {/* Full-Bleed Horizontal Scrolling Track */}
      <div className="mt-12 relative">
        <div
          ref={scrollerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={handleClickCapture}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth px-5 md:px-10 lg:px-[max(2rem,calc((100vw-1216px)/2+2rem))] pb-4 cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {featuredPartnerProducts.map((p) => {
            const Icon = domainIconMap[p.domain] || Layers;

            return (
              <article
                key={p.slug}
                className="w-[290px] sm:w-[320px] lg:w-[350px] shrink-0 snap-start group flex flex-col items-center text-center"
              >
                {/* Rounded Visual Frame */}
                <Link
                  href={`/collaboration#${p.slug}`}
                  draggable={false}
                  className="w-full aspect-[4/3] rounded-[20px] overflow-hidden border border-line bg-obsidian relative flex items-center justify-center p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-white">
                    <img
                      src={p.imageMeta.src}
                      alt={p.name}
                      draggable={false}
                      className="h-full w-full object-cover scale-[1.09] transition-transform duration-300 group-hover:scale-[1.12] motion-reduce:transition-none"
                    />
                  </div>
                </Link>

                {/* Centered Domain Icon Badge */}
                <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-canvas text-gold-text">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>

                {/* Product Name */}
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink">
                  {p.name}
                </h3>

                {/* 2-Line Clamped Verbatim Summary */}
                <p className="mt-2 text-sm leading-6 text-body line-clamp-2 max-w-[30ch]">
                  {p.summary}
                </p>

                {/* Read More Link */}
                <Link
                  href={`/collaboration#${p.slug}`}
                  draggable={false}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gold-text hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
                >
                  Read More
                </Link>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Control Bar */}
      <div className="mt-8 mx-auto max-w-[1216px] px-5 md:px-8 flex items-center justify-between gap-4">
        <Link
          href="/collaboration"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-gold-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
        >
          <span>View all {partnerProducts.length} solutions</span>
          <ArrowRight className="h-4 w-4 text-gold-text" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll partner solutions left"
            className="h-10 w-10 rounded-full border border-line bg-canvas hover:border-gold flex items-center justify-center text-ink transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll partner solutions right"
            className="h-10 w-10 rounded-full border border-line bg-canvas hover:border-gold flex items-center justify-center text-ink transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
