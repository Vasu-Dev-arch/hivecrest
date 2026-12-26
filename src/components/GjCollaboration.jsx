import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { partnerDomains, partnerMeta } from "@/data/partnerProducts";
import Rise from "@/components/Rise";

export default function GjCollaboration() {
  return (
    <section
      id="collaboration"
      className="bg-stone border-t border-line py-20 lg:py-28 scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-start">
        {/* Left Column */}
        <Rise className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
            Development Collaboration
          </p>

          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-ink">
            {partnerMeta.sectionTitle}
          </h2>

          <p className="mt-5 text-base leading-7 text-body max-w-[50ch]">
            Developed in collaboration with {partnerMeta.partnerName}, presented
            separately from Hivecrest&apos;s in-house products.
          </p>

          <div className="mt-8">
            <Link
              href="/collaboration"
              className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white hover:bg-raised transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-stone"
            >
              <span>Explore Collaboration Suite</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Rise>

        {/* Right Column: Quiet 7-Domain Hairline Index */}
        <div className="lg:col-span-7 border-t border-line">
          {partnerDomains.map((group) => (
            <div
              key={group.id}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-line py-4"
            >
              <span className="text-base font-medium text-ink shrink-0">
                {group.domain}
              </span>
              <span className="text-sm text-body sm:text-right">
                {group.products.map((p) => p.name).join(", ")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
