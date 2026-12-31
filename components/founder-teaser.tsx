import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Choreography } from "@/components/choreography";
import {
  FounderPortrait,
  FounderSignature,
} from "@/components/founder-profile";
import { LivingWaveCanvas } from "@/components/living-wave-canvas";
import { founder } from "@/content/company";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

/** Home page band: the founder's quote, leading to the full message on About. */
export function FounderTeaser() {
  return (
    <section
      aria-labelledby="founder-heading"
      className="on-dark relative isolate overflow-hidden bg-obsidian-900 py-16 lg:py-28"
    >
      <div className="absolute inset-0 -z-10 opacity-50">
        <LivingWaveCanvas />
      </div>

      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Choreography variant="slide-left" className="lg:col-span-4">
          <FounderPortrait className="size-48 lg:h-auto lg:w-full lg:max-w-88" />
        </Choreography>

        <div className="lg:col-span-8">
          <Choreography>
            <h2
              id="founder-heading"
              className="text-lg font-semibold text-accent lg:text-xl"
            >
              {founder.heading}
            </h2>
          </Choreography>
          <Choreography variant="mask-quote" delay={100}>
            <blockquote className="type-h2 mt-6">{founder.quote}</blockquote>
          </Choreography>
          <Choreography
            delay={180}
            className="mt-9 flex flex-col gap-7 border-t border-line pt-7 lg:flex-row lg:items-end lg:justify-between"
          >
            <FounderSignature />
            <Link
              href={routes.founder}
              className="nav-underline group inline-flex items-center gap-2 self-start py-1 text-base font-semibold lg:self-auto"
            >
              {ui.founderLink}
              <ArrowRight
                aria-hidden
                className="size-4 text-accent transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Choreography>
        </div>
      </div>
    </section>
  );
}
