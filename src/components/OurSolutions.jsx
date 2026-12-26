import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { platforms } from "@/data/platforms";
import Rise from "@/components/Rise";
import StickyShowcase from "@/components/StickyShowcase";
import PlatformVisual from "@/components/PlatformVisual";

export default function OurSolutions() {
  const chapters = platforms.map((p) => {
    const lead = p.overview.split(". ")[0].replace(/\.$/, "") + ".";

    return (
      <div key={p.slug}>
        <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
          {p.name}
        </h3>
        <p className="mt-3 text-base font-medium text-gold-text">{p.tagline}</p>
        <p className="mt-4 text-[17px] leading-7 font-normal text-body max-w-[44ch]">
          {lead}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Link
            href={`/products/${p.slug}`}
            className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-raised focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <span>Explore Platform</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href={`/?product=${p.slug}#contact`}
            className="text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-gold-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
          >
            Request Demo
          </Link>
        </div>
      </div>
    );
  });

  const visuals = platforms.map((p) => (
    <PlatformVisual key={p.slug} platform={p} />
  ));

  return (
    <section
      id="works"
      className="scroll-mt-[72px] bg-canvas pt-16 pb-16 lg:pt-24 lg:pb-24"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8">
        <Rise>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
            Our Solutions
          </h2>
        </Rise>

        <div className="mt-6 lg:mt-4">
          <StickyShowcase chapters={chapters} visuals={visuals} />
        </div>
      </div>
    </section>
  );
}
