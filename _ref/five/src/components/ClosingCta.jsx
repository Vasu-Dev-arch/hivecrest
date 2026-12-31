import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ClosingCta({ title, subtitle, href, label }) {
  return (
    <section className="border-t border-line bg-stone pt-14 pb-20 lg:pt-20 lg:pb-32">
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-ink">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-base sm:text-[17px] leading-7 text-body max-w-[54ch]">
              {subtitle}
            </p>
          )}
        </div>

        <Link
          href={href}
          className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-gold active:bg-gold shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-stone"
        >
          <span>{label}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
