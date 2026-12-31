import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonClass } from "@/components/button-class";
import { KineticHeading } from "@/components/kinetic-heading";
import { OperationsPreview } from "@/components/operations-preview";
import { hero } from "@/content/home";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

/** Fills the first screen, with its two columns centred in it. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-var(--header-h))] flex-col bg-canvas"
    >
      {/* A warm glow behind the preview card. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-0 -z-10 hidden size-176 translate-x-1/4 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(200_136_22/0.13),transparent)] lg:block"
      />

      <div className="wrap grid flex-1 items-center gap-12 py-12 lg:grid-cols-[minmax(0,13fr)_minmax(29rem,12fr)] lg:gap-12 lg:py-14">
        <div>
          {/* Sized so "Turning your problems" (11.3em) fits one line: three lines in all. */}
          <KineticHeading
            id="hero-heading"
            text={hero.heading}
            className="type-h1 text-[clamp(1.75rem,7.8vw,2.125rem)] lg:text-[clamp(2.25rem,3.8vw,3.125rem)] lg:leading-[1.12] lg:font-stretch-[112%]"
          />
          <p className="mt-6 max-w-[46ch] text-muted motion-safe:animate-rise motion-safe:[animation-delay:380ms]">
            {hero.intro}
          </p>
          <div className="mt-9 motion-safe:animate-rise motion-safe:[animation-delay:480ms]">
            <Link
              href={routes.products}
              className={buttonClass("group h-13 px-8 text-base")}
            >
              {ui.exploreWorks}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <OperationsPreview className="motion-safe:animate-rise motion-safe:[animation-delay:300ms]" />
      </div>
    </section>
  );
}
