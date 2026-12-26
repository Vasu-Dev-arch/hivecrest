import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ClosingCta({ title, subtitle, href, label }) {
  return (
    <section className="border-t border-line bg-stone pt-16 pb-24 lg:pt-20 lg:pb-32">
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-ink">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-[17px] leading-7 text-body max-w-[54ch]">
              {subtitle}
            </p>
          )}
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-raised shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-stone"
        >
          <span>{label}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
