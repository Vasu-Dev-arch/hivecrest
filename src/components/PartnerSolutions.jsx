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
import Rise from "@/components/Rise";

const domainIconMap = {
  "Education Management": GraduationCap,
  "HR & Workforce Management": Users,
  "Asset & Facility Management": Package,
  Automotive: Wrench,
  "Smart Parking": Car,
  "Hospitality & Guest Services": ConciergeBell,
};

function PartnerCard({ product }) {
  const Icon = domainIconMap[product.domain] || Layers;

  return (
    <article className="w-[280px] sm:w-[300px] lg:w-[300px] xl:w-[330px] shrink-0 snap-start group flex flex-col items-center text-center">
      {/* Clean White Hairline Card Frame (stationary on hover) */}
      <Link
        href={`/collaboration#${product.slug}`}
        draggable={false}
        className="w-full aspect-[16/10] rounded-[18px] overflow-hidden border border-line bg-white flex items-center justify-center transition-colors duration-300 group-hover:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <img
          src={product.imageMeta.src}
          alt={product.name}
          draggable={false}
          style={{ clipPath: "inset(5.5% 4.5% 5.5% 4.5%)" }}
          className="h-full w-full object-contain scale-[1.12] transition-transform duration-300 ease-out group-hover:-translate-y-2.5 group-hover:scale-[1.16] motion-reduce:transition-none"
        />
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
        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gold-text hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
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
  const prefersReduced = useReducedMotion();

  const [maxShift, setMaxShift] = useState(0);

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

  return (
    <section
      id="collaboration"
      className="relative z-20 scroll-mt-[72px] border-t border-line bg-stone pt-14 pb-24 lg:pt-16 lg:pb-32 overflow-x-clip"
    >
      {/* Desktop Vertical Scroll -> Horizontal Rail */}
      <div ref={trackRef} className="hidden lg:block relative h-[210vh]">
        <div className="sticky top-[72px] flex min-h-[calc(100svh-72px)] flex-col justify-center py-8">
          {/* Centered Header */}
          <div className="mx-auto w-full max-w-[1216px] px-8 text-center">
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

          {/* Horizontal Card Viewport */}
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
                <PartnerCard key={p.slug} product={p} />
              ))}
            </motion.div>
          </div>

          {/* Centered View All Link */}
          <div className="mt-6 flex justify-center px-8">
            <Link
              href="/collaboration"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-gold-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              <span>View all {partnerProducts.length} solutions</span>
              <ArrowRight className="h-4 w-4 text-gold-text" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Horizontal Snap Strip */}
      <div className="lg:hidden">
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

        <div className="mt-8 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth px-5 md:px-8 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {featuredPartnerProducts.map((p) => (
            <PartnerCard key={p.slug} product={p} />
          ))}
        </div>

        <div className="mt-6 mx-auto max-w-[1216px] px-5 md:px-8 flex justify-center">
          <Link
            href="/collaboration"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-gold-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
          >
            <span>View all {partnerProducts.length} solutions</span>
            <ArrowRight className="h-4 w-4 text-gold-text" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
