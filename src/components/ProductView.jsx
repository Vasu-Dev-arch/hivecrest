import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProductModuleJump from "@/components/ProductModuleJump";
import ClosingCta from "@/components/ClosingCta";
import Rise from "@/components/Rise";

export default function ProductView({ platform, otherProducts }) {
  const dotIndex = platform.overview.indexOf(". ");
  const leadSentence =
    dotIndex !== -1
      ? platform.overview.slice(0, dotIndex + 1)
      : platform.overview;
  const remainingOverview =
    dotIndex !== -1 ? platform.overview.slice(dotIndex + 2) : "";

  return (
    <>
      {/* 1. Product Header */}
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/#works" },
          { label: platform.shortName || platform.name },
        ]}
        title={platform.name}
        tagline={platform.tagline}
        lead={leadSentence}
        secondaryLead={remainingOverview}
        actions={
          <>
            <Link
              href={`/?product=${platform.slug}#contact`}
              className="group w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white hover:bg-gold active:bg-gold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Request Demo</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href="#modules"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] rounded-md border border-line bg-canvas px-4 text-sm font-medium text-ink transition-colors hover:text-gold-text hover:border-gold sm:min-h-0 sm:rounded-sm sm:border-0 sm:bg-transparent sm:p-0 sm:underline sm:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              All Modules
            </a>
          </>
        }
      />

      {/* 2. Interactive Module Map (No duplicate descriptions) */}
      <section className="bg-canvas py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <ProductModuleJump
            slug={platform.slug}
            modules={platform.modules}
          />
        </div>
      </section>

      {/* 3. All Modules Specification */}
      <section
        id="modules"
        className="bg-stone border-t border-line pt-14 pb-20 lg:pt-28 lg:pb-32 scroll-mt-[72px]"
      >
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <Rise>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-ink">
              Complete Module Breakdown
            </h2>
          </Rise>

          <div className="mt-10 lg:mt-12 border-t border-line">
            {platform.modules.map((m, i) => (
              <div
                key={m.title}
                id={`module-${i + 1}`}
                className="scroll-mt-24 lg:scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-y-2 lg:gap-x-8 border-b border-line py-6 lg:py-7 items-baseline"
              >
                <div className="lg:col-span-2">
                  <span className="font-mono text-xs text-gold-text tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="lg:col-span-3">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                    {m.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-base lg:text-[17px] leading-7 font-normal text-body max-w-[65ch]">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Operational Value Band (Overlapping Solid Obsidian) */}
      <section className="relative z-10 -mt-6 rounded-t-[20px] lg:rounded-t-[24px] overflow-x-clip bg-obsidian text-white py-14 lg:py-28">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <Rise>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-white">
              Operational Value
            </h2>
          </Rise>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 md:gap-x-10 border-t border-white/10">
            {platform.value.map((v, i) => {
              const text = typeof v === "string" ? v : v.title;
              return (
                <div
                  key={text}
                  className="border-b border-white/10 py-5 flex items-baseline gap-4"
                >
                  <span className="font-mono text-xs text-gold-bright shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base leading-7 text-white/85">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Other Platforms */}
      <section className="bg-canvas py-14 lg:py-24">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <Rise>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-ink">
              Other In-House Platforms
            </h2>
          </Rise>

          <div className="mt-8 border-t border-line">
            {otherProducts.map((other) => (
              <Link
                key={other.slug}
                href={`/products/${other.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line py-7 hover:bg-stone/60 transition-colors sm:px-3 -mx-0 sm:-mx-3 rounded-md"
              >
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-ink group-hover:text-gold-text transition-colors">
                    {other.name}
                  </h3>
                  <p className="mt-1 text-sm text-body">{other.tagline}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-body">
                    {other.modules.length} modules
                  </span>
                  <ArrowRight
                    className="h-5 w-5 text-gold-text group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing Demo CTA */}
      <ClosingCta
        title={platform.name}
        subtitle={platform.tagline}
        href={`/?product=${platform.slug}#contact`}
        label="Request Demo"
      />
    </>
  );
}
