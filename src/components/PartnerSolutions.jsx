import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  featuredPartnerProducts,
  partnerMeta,
  partnerProducts,
} from "@/data/partnerProducts";
import Rise from "@/components/Rise";
import ProductCard from "@/components/ProductCard";

export default function PartnerSolutions() {
  return (
    <section
      id="collaboration"
      className="scroll-mt-[72px] border-t border-line bg-stone pt-20 pb-24 lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Rise>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
              Partner Solutions
            </h2>
            <p className="mt-3 text-[17px] leading-7 font-normal text-body max-w-[58ch]">
              Developed in collaboration with {partnerMeta.partnerName},
              presented separately from Hivecrest&apos;s in-house products.
            </p>
          </Rise>

          <Link
            href="/collaboration"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-gold-text shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
          >
            <span>View all {partnerProducts.length} solutions</span>
            <ArrowRight className="h-4 w-4 text-gold-text" aria-hidden="true" />
          </Link>
        </div>

        {/* 6-Card Visual Grid (Scroll-Snap on mobile, 3x2 grid on lg+) */}
        <div className="mt-12 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-5 px-5 lg:mx-0 lg:px-0 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-3 lg:gap-6">
          {featuredPartnerProducts.map((p) => (
            <ProductCard
              key={p.slug}
              product={p}
              showSummary={false}
              className="w-[82vw] max-w-[340px] shrink-0 snap-start lg:w-auto lg:max-w-none"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
