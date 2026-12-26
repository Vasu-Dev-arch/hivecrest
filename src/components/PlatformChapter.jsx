"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ModuleMap from "@/components/ModuleMap";

export default function PlatformChapter({ platform }) {
  const [active, setActive] = useState(0);
  const { slug, name, tagline, overview, modules } = platform;
  const lead = overview.split(". ")[0].replace(/\.$/, "") + ".";

  return (
    <article className="grid grid-cols-1 gap-y-10 border-t border-line first:border-t-0 py-16 lg:grid-cols-12 lg:gap-x-8 lg:py-24">
      {/* Left Column */}
      <div className="lg:col-span-4 flex flex-col justify-start">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
          {modules.length} modules
        </p>

        <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] leading-[1.08] text-ink">
          {name}
        </h3>

        <p className="mt-3 text-lg leading-snug text-gold-text">{tagline}</p>

        <p className="mt-5 text-base leading-7 text-body">{lead}</p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href={`/products/${slug}`}
            className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white hover:bg-raised transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <span>Explore Platform</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href={`/?product=${slug}#contact`}
            className="text-sm font-medium text-ink underline underline-offset-4 hover:text-gold-text transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
          >
            Request Demo
          </Link>
        </div>
      </div>

      {/* Right Column: Solid Obsidian Module Map + Zero-Jump Caption Bar */}
      <div className="lg:col-span-8">
        <div className="flex flex-col overflow-clip rounded-[10px] bg-obsidian">
          <div className="flex-1 p-5 md:p-8">
            <ModuleMap
              slug={slug}
              modules={modules}
              active={active}
              onSelect={setActive}
            />
          </div>

          <div className="grid border-t border-white/10 bg-raised px-5 py-5 md:px-8">
            {modules.map((m, i) => (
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
    </article>
  );
}
