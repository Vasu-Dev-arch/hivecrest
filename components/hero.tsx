import { ArrowRight, Hospital, Truck, Wrench } from "lucide-react";
import Link from "next/link";
import { GetInTouch } from "@/components/get-in-touch";
import { OperationsPreview } from "@/components/operations-preview";
import { company } from "@/content/company";
import { hero } from "@/content/home";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

const sectors = [
  { icon: Truck, label: hero.sectors.fleet },
  { icon: Wrench, label: hero.sectors.workshops },
  { icon: Hospital, label: hero.sectors.hospitals },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-canvas">
      <div className="wrap grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-14 lg:py-14">
        <div>
          {/* Not uppercase: that would turn "iTNT" into "ITNT". */}
          <p className="text-[0.9375rem] font-semibold text-accent motion-safe:animate-rise">
            {company.credentials.join(" · ")}
          </p>
          <h1
            id="hero-heading"
            className="type-h1 mt-5 motion-safe:animate-rise motion-safe:[animation-delay:100ms] lg:text-[clamp(2.5rem,3.5vw,3.25rem)] lg:font-stretch-[112%]"
          >
            {hero.heading}
          </h1>
          <p className="mt-6 max-w-[46ch] text-muted motion-safe:animate-rise motion-safe:[animation-delay:200ms]">
            {hero.intro}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 motion-safe:animate-rise motion-safe:[animation-delay:300ms]">
            <GetInTouch />
            <Link
              href={routes.works}
              className="nav-underline group inline-flex items-center gap-2 py-2 text-base font-semibold"
            >
              {ui.exploreWorks}
              <ArrowRight
                aria-hidden
                className="size-4 text-accent transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <OperationsPreview className="motion-safe:animate-rise motion-safe:[animation-delay:300ms]" />
      </div>

      <div className="border-t border-line">
        <ul className="wrap grid divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {sectors.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 py-4 text-base font-medium lg:justify-center lg:px-6"
            >
              <Icon aria-hidden className="size-5 shrink-0 text-accent" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
