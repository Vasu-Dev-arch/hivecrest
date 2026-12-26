"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ModuleMap from "@/components/ModuleMap";
import Rise from "@/components/Rise";

export default function ProductView({ platform, otherProducts }) {
  const [active, setActive] = useState(0);

  const dotIndex = platform.overview.indexOf(". ");
  const leadSentence =
    dotIndex !== -1 ? platform.overview.slice(0, dotIndex + 1) : platform.overview;
  const remainingOverview =
    dotIndex !== -1 ? platform.overview.slice(dotIndex + 2) : "";

  return (
    <>
      {/* 1. Product Header */}
      <section className="bg-canvas pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-xs uppercase tracking-[0.14em] text-body flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#works" className="hover:text-ink transition-colors">
              Platforms
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold-text">
              {platform.shortName || platform.name}
            </span>
          </nav>

          <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
            {platform.modules.length} modules
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold tracking-[-0.035em] leading-[1.03] text-ink max-w-4xl">
            {platform.name}
          </h1>

          <p className="mt-4 text-xl md:text-2xl font-medium text-gold-text max-w-3xl">
            {platform.tagline}
          </p>

          {/* 2-Column Overview Split */}
          <div className="mt-10 pt-8 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-6 items-start">
            <div className="lg:col-span-6">
              <p className="text-lg leading-8 text-ink">{leadSentence}</p>
            </div>
            {remainingOverview && (
              <div className="lg:col-span-6">
                <p className="text-base leading-7 text-body max-w-[60ch]">
                  {remainingOverview}
                </p>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href={`/?product=${platform.slug}#contact`}
              className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white hover:bg-raised transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Request Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="#modules"
              className="text-sm font-medium text-ink underline underline-offset-4 hover:text-gold-text transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              All Modules
            </a>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Interactive Module Map */}
      <section className="bg-canvas pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <div className="flex flex-col overflow-clip rounded-[10px] bg-obsidian">
            <div className="px-5 py-3.5 md:px-8 border-b border-white/10 flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-gold-bright">
                Module Architecture
              </span>
              <span className="font-mono text-xs text-white/50">
                Select any module
              </span>
            </div>

            <div className="p-5 md:p-8">
              <ModuleMap
                slug={platform.slug}
                modules={platform.modules}
                active={active}
                onSelect={setActive}
              />
            </div>

            <div className="grid border-t border-white/10 bg-raised px-5 py-5 md:px-8">
              {platform.modules.map((m, i) => (
                <p
                  key={m.title}
                  aria-hidden={active !== i}
                  className={`[grid-area:1/1] text-sm leading-6 text-white/85 ${
                    active === i ? "" : "invisible"
                  }`}
                >
                  <span className="mr-2 font-medium text-gold-bright">
                    {m.title}.
                  </span>
                  {m.description}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. All Modules Specification */}
      <section
        id="modules"
        className="bg-stone border-t border-line py-20 lg:py-28 scroll-mt-[72px]"
      >
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <Rise>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
              Platform Modules
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-ink">
              Complete Module Breakdown
            </h2>
          </Rise>

          <div className="mt-12 border-t border-line">
            {platform.modules.map((m, i) => (
              <div
                key={m.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-y-2 lg:gap-x-8 border-b border-line py-7 items-baseline"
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
                  <p className="text-base leading-7 text-body max-w-[65ch]">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Business Value Band */}
      <section className="bg-obsidian text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <Rise>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-bright">
              Business Value
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-white">
              Operational Value
            </h2>
          </Rise>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 md:gap-x-10 border-t border-white/10">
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

      {/* 5. Other Platforms & Closing Demo CTA */}
      <section className="bg-canvas border-t border-line py-20 lg:py-24">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
            Other In-House Platforms
          </p>

          <div className="mt-6 border-t border-line">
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

          {/* Closing Demo Strip */}
          <div className="mt-14 pt-10 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-ink">
                {platform.name}
              </h3>
              <p className="mt-1 text-base text-body">{platform.tagline}</p>
            </div>

            <Link
              href={`/?product=${platform.slug}#contact`}
              className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white hover:bg-raised transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Request Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
