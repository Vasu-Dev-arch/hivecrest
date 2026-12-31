import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonClass } from "@/components/button-class";
import { HeroPreview } from "@/components/hero-preview";
import { KineticHeading } from "@/components/kinetic-heading";
import { hero } from "@/content/home";
import { ui } from "@/content/ui";
import { contactHref, routes } from "@/lib/routes";

const actions = [
  { href: contactHref(), label: ui.cta, tone: "gold" },
  { href: routes.products, label: ui.exploreWorks, tone: "outline" },
] as const;

/** Fills the first screen, with its two columns centred in it. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100svh-var(--header-h))] flex-col bg-canvas"
    >
      <div className="wrap grid flex-1 items-center gap-12 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          {/* From lg the last line, "remarkable solutions.", is 9.75em wide and fills the column. */}
          <KineticHeading
            id="hero-heading"
            text={hero.heading}
            breakAfter={hero.headingBreaks}
            className="type-h1 text-[clamp(1.75rem,7.8vw,2.125rem)] lg:text-[clamp(2.75rem,4.5vw,3.5rem)] lg:leading-[1.08] lg:font-stretch-[104%] lg:tracking-[-0.03em]"
          />
          <p className="mt-6 max-w-[46ch] text-muted motion-safe:animate-rise motion-safe:[animation-delay:380ms] lg:mt-7">
            {hero.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 motion-safe:animate-rise motion-safe:[animation-delay:480ms]">
            {actions.map(({ href, label, tone }) => (
              <Link
                key={href}
                href={href}
                className={buttonClass("group h-12 px-5 text-base", tone)}
              >
                {label}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>

        <HeroPreview className="motion-safe:animate-rise motion-safe:[animation-delay:300ms]" />
      </div>
    </section>
  );
}
