"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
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
import { KineticHeading, StaggerBlock } from "@/components/MotionFlow";

const domainIconMap = {
  "Education Management": GraduationCap,
  "HR & Workforce Management": Users,
  "Asset & Facility Management": Package,
  Automotive: Wrench,
  "Smart Parking": Car,
  "Hospitality & Guest Services": ConciergeBell,
};

function PartnerCard({ product, cardWidthClass = "lg:w-[300px] xl:w-[330px]" }) {
  const Icon = domainIconMap[product.domain] || Layers;

  return (
    <article
      className={`${cardWidthClass} shrink-0 group flex flex-col items-center text-center`}
    >
      {/* Clean White Hairline Card Frame (stationary on hover) */}
      <Link
        href={`/collaboration#${product.slug}`}
        draggable={false}
        className="w-full aspect-[16/10] rounded-[18px] overflow-hidden border border-line bg-white flex items-center justify-center transition-colors duration-300 group-hover:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <div className="h-full w-full transition-transform duration-150 group-active:scale-[0.98] motion-reduce:transition-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageMeta.src}
            alt={product.name}
            draggable={false}
            style={{ clipPath: "inset(5.5% 4.5% 5.5% 4.5%)" }}
            className="h-full w-full object-contain scale-[1.12] transition-transform duration-300 ease-out group-hover:-translate-y-2.5 group-hover:scale-[1.16] motion-reduce:transition-none"
          />
        </div>
      </Link>

      {/* Centered Domain Icon Badge */}
      <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-canvas text-gold-text">
        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
      </div>

      {/* Product Name */}
      <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink">
        {product.name}
      </h3>

      {/* 2-Line Clamped Verbatim Summary */}
      <p className="mt-2 text-sm leading-6 text-body line-clamp-2 max-w-[30ch]">
        {product.summary}
      </p>

      {/* Read More Link */}
      <Link
        href={`/collaboration#${product.slug}`}
        draggable={false}
        className="mt-3 inline-flex items-center gap-1 min-h-[44px] lg:min-h-0 px-2 lg:px-0 text-sm font-medium text-gold-text hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
      >
        Read More
      </Link>
    </article>
  );
}

export default function PartnerSolutions() {
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const railRef = useRef(null);
  const mobileScrollerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [maxShift, setMaxShift] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const updateShift = () => {
      if (!railRef.current || !viewportRef.current) return;
      const shift = Math.max(
        0,
        railRef.current.scrollWidth - viewportRef.current.clientWidth
      );
      setMaxShift(shift);
    };

    updateShift();
    const ro = new ResizeObserver(updateShift);
    if (railRef.current) ro.observe(railRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", updateShift);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateShift);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const railX = useTransform(scrollYProgress, [0.06, 0.94], [0, -maxShift]);

  const handleMobileScroll = () => {
    const el = mobileScrollerRef.current;
    if (!el || el.children.length === 0) return;

    const firstChild = el.children[0];
    const cardWidth = firstChild ? firstChild.offsetWidth : 300;
    const cardStep = cardWidth + 16; // matches gap-4 (16px)
    if (cardStep <= 0) return;

    const idx = Math.min(
      featuredPartnerProducts.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardStep))
    );
    if (idx !== activeSlide) {
      setActiveSlide(idx);
    }
  };

  const scrollToSlide = (idx) => {
    const el = mobileScrollerRef.current;
    if (!el) return;
    const targetChild = el.children[idx];
    if (!targetChild) return;

    const targetLeft =
      targetChild.offsetLeft - (el.clientWidth - targetChild.offsetWidth) / 2;
    el.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setActiveSlide(idx);
  };

  return (
    <section
      id="collaboration"
      className="relative z-20 scroll-mt-[72px] border-t border-line bg-stone pt-14 pb-20 lg:pt-16 lg:pb-32 overflow-x-clip"
    >
      {/* Desktop Vertical Scroll -> Horizontal Rail (Preserved) */}
      <div ref={trackRef} className="hidden lg:block relative h-[210vh]">
        <div className="sticky top-[72px] flex min-h-[calc(100svh-72px)] flex-col justify-center py-8">
          {/* Centered Header */}
          <div className="mx-auto w-full max-w-[1216px] px-8 text-center">
            <KineticHeading
              as="h2"
              className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink"
            >
              Our Collaborations
            </KineticHeading>
            <StaggerBlock delay={0.1} y={16}>
              <p className="mt-3 mx-auto text-[17px] leading-7 font-normal text-body max-w-[58ch]">
                Developed in collaboration with {partnerMeta.partnerName},
                presented separately from Hivecrest&apos;s in-house products.
              </p>
            </StaggerBlock>
          </div>

          {/* Horizontal Card Viewport */}
          <StaggerBlock delay={0.16} y={24} className="w-full">
            <div
              ref={viewportRef}
              className={`relative mt-8 w-full py-2 ${
                prefersReduced ? "overflow-x-auto" : "overflow-x-clip"
              }`}
            >
              <motion.div
                ref={railRef}
                style={{ x: prefersReduced ? 0 : railX }}
                className="flex w-max items-stretch gap-7 px-[max(2rem,calc((100vw-1216px)/2+2rem))]"
              >
                {featuredPartnerProducts.map((p) => (
                  <PartnerCard
                    key={p.slug}
                    product={p}
                    cardWidthClass="lg:w-[300px] xl:w-[330px] snap-start"
                  />
                ))}
              </motion.div>
            </div>
          </StaggerBlock>

          {/* Centered View All Link */}
          <StaggerBlock delay={0.2} y={14} className="mt-6 flex justify-center px-8">
            <Link
              href="/collaboration"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-gold-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              <span>View all {partnerProducts.length} collaborations</span>
              <ArrowRight className="h-4 w-4 text-gold-text" aria-hidden="true" />
            </Link>
          </StaggerBlock>
        </div>
      </div>

      {/* Mobile & Tablet Swipe Showcase */}
      <div className="lg:hidden">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8 text-center">
          <KineticHeading
            as="h2"
            className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink"
          >
            Our Collaborations
          </KineticHeading>
          <StaggerBlock delay={0.1} y={16}>
            <p className="mt-3 mx-auto text-[16px] sm:text-[17px] leading-7 font-normal text-body max-w-[58ch]">
              Developed in collaboration with {partnerMeta.partnerName},
              presented separately from Hivecrest&apos;s in-house products.
            </p>
          </StaggerBlock>
        </div>

        <StaggerBlock delay={0.15} y={24}>
          <div
            ref={mobileScrollerRef}
            onScroll={handleMobileScroll}
            className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth px-[9vw] sm:px-8 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {featuredPartnerProducts.map((p) => (
              <PartnerCard
                key={p.slug}
                product={p}
                cardWidthClass="w-[82vw] max-w-[320px] snap-center"
              />
            ))}
          </div>
        </StaggerBlock>

        {/* Interactive Gold Progress Dots */}
        <div
          className="mt-5 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Our Collaborations slides"
        >
          {featuredPartnerProducts.map((p, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${p.name}`}
                onClick={() => scrollToSlide(idx)}
                className="flex h-7 items-center justify-center px-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-gold"
                      : "w-1.5 bg-line hover:bg-body/40"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-6 mx-auto max-w-[1216px] px-5 md:px-8 flex justify-center">
          <Link
            href="/collaboration"
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-gold-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
          >
            <span>View all {partnerProducts.length} collaborations</span>
            <ArrowRight className="h-4 w-4 text-gold-text" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
