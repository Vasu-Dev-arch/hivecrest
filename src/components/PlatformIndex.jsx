import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { platforms } from "@/data/platforms";
import PlatformMotif from "./PlatformMotif";
import Rise from "./Rise";

export default function PlatformIndex() {
  return (
    <section id="works" className="scroll-mt-[72px] bg-canvas py-14 lg:py-16">
      <div className="mx-auto max-w-[1216px] px-5 md:px-8">
        <Rise className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
              In-House Products
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
              Hivecrest In-House Works
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-body">
            {platforms.length} Flagship Platforms
          </p>
        </Rise>

        {/* Single unified 3-column architectural folio */}
        <ul className="mt-8 grid grid-cols-1 overflow-clip rounded-[10px] border border-line bg-canvas divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {platforms.map((p, index) => {
            const lead = p.overview.split(". ")[0].replace(/\.$/, "") + ".";
            return (
              <li
                key={p.slug}
                className="group relative flex flex-col justify-between bg-canvas transition-colors duration-200 hover:bg-stone focus-within:bg-stone"
              >
                <div>
                  {/* Bespoke Solid Obsidian Blueprint Strip */}
                  <div className="bg-obsidian px-6 pt-4 pb-5 border-b border-line">
                    <div className="mb-3.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                      <span className="text-gold-bright">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-white/60">
                        {p.modules.length} modules
                      </span>
                    </div>
                    <div aria-hidden="true" className="h-24 w-full">
                      <PlatformMotif slug={p.slug} count={p.modules.length} />
                    </div>
                  </div>

                  {/* Editorial Typography Body */}
                  <div className="p-6 lg:p-7">
                    <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink">
                      {p.name}
                    </h3>
                    <p className="mt-2.5 text-sm font-medium leading-6 text-gold-text">
                      {p.tagline}
                    </p>
                    <p className="mt-3.5 text-sm leading-6 text-body">{lead}</p>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4 lg:px-7">
                  <Link
                    href={`/products/${p.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink after:absolute after:inset-0"
                  >
                    View all {p.modules.length} modules
                    <ArrowRight
                      className="h-4 w-4 text-gold-text transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={`/?product=${p.slug}#contact`}
                    className="relative z-10 text-xs font-medium text-body underline underline-offset-4 transition-colors hover:text-ink"
                  >
                    Request Demo
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
