import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonClass } from "@/components/button-class";
import { KineticHeading } from "@/components/kinetic-heading";
import { OperationsPreview } from "@/components/operations-preview";
import { ProductEmblem } from "@/components/product-emblem";
import { hero } from "@/content/home";
import {
  fleetManagementSystem,
  hims,
  productPath,
  serviceDesk,
} from "@/content/products";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

const sectors = [
  { product: fleetManagementSystem, label: hero.sectors.fleet },
  { product: serviceDesk, label: hero.sectors.workshops },
  { product: hims, label: hero.sectors.hospitals },
];

/** Fills the first screen exactly: the industry strip is its bottom edge. */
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

      <div className="wrap grid flex-1 items-center gap-12 py-12 lg:grid-cols-[minmax(0,11fr)_minmax(0,12fr)] lg:gap-14 lg:py-10">
        <div>
          <KineticHeading
            id="hero-heading"
            text={hero.heading}
            className="type-h1 lg:text-[clamp(2.5rem,3.6vw,3.5rem)] lg:font-stretch-[112%]"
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

      <div className="border-t border-line motion-safe:animate-rise motion-safe:[animation-delay:620ms]">
        <ul className="wrap grid divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {sectors.map(({ product, label }) => (
            <li key={label}>
              <Link
                href={productPath(product)}
                className="group flex items-center gap-3 py-3.5 text-base font-medium transition-colors hover:text-accent lg:justify-center lg:px-6 lg:py-4"
              >
                <ProductEmblem slug={product.slug} size="sm" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
