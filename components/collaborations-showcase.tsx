import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Choreography } from "@/components/choreography";
import { CategoryIcon } from "@/components/collaboration-visual";
import { gjCategories } from "@/content/gj-global";
import { collaborations } from "@/content/home";
import { cx } from "@/lib/cx";
import { routes } from "@/lib/routes";

/** From lg the tiles sit four over three, both rows filling the full width. */
const FIRST_ROW = 4;

/** Home band: the partnership, and the domains it covers. */
export function CollaborationsShowcase() {
  return (
    <section
      aria-labelledby="collaborations-heading"
      className="on-dark bg-obsidian-900 py-14 lg:py-20"
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
        <Choreography variant="slide-left">
          <h2
            id="collaborations-heading"
            className="type-h2 lg:text-[clamp(2.25rem,3.4vw,3rem)] lg:leading-[1.1] lg:font-stretch-[104%]"
          >
            {collaborations.heading}
          </h2>
          <p className="mt-4 text-xl leading-snug font-semibold lg:mt-5 lg:text-2xl">
            {collaborations.partners}
          </p>
          <p className="mt-4 text-muted">{collaborations.summary}</p>
          {/* Neutral, not gold: gold marks what Hivecrest built in-house. */}
          <Link
            href={routes.collaborations}
            className="group mt-5 inline-flex items-center gap-2.5 py-1 text-base font-semibold"
          >
            {collaborations.link}
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </Choreography>

        <Choreography
          as="ul"
          variant="cascade"
          className="grid grid-cols-2 gap-2.5 lg:grid-cols-12"
        >
          {gjCategories.map(({ slug, name, shortName }, index) => (
            // The reveal moves the <li>, so hover effects live on the link inside it.
            <li
              key={slug}
              className={cx(
                "max-lg:last:odd:col-span-2",
                index < FIRST_ROW ? "lg:col-span-3" : "lg:col-span-4",
              )}
            >
              <Link
                href={`${routes.collaborations}#${slug}`}
                className="flex h-full flex-col gap-3 rounded-lg border border-graphite/70 bg-obsidian-800 p-4 transition-colors hover:border-graphite-light hover:bg-obsidian-700"
              >
                <CategoryIcon category={name} className="size-5 text-foreground/85" />
                <span className="text-[0.9375rem] leading-snug font-semibold">
                  {shortName}
                </span>
              </Link>
            </li>
          ))}
        </Choreography>
      </div>
    </section>
  );
}
