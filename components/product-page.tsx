import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { Choreography } from "@/components/choreography";
import { ContactBand } from "@/components/contact-band";
import { GetInTouch } from "@/components/get-in-touch";
import { KineticHeading } from "@/components/kinetic-heading";
import { LivingWaveCanvas } from "@/components/living-wave-canvas";
import { ModuleExplorer } from "@/components/module-explorer";
import { ProductCardGrid } from "@/components/product-card";
import { ProductEmblem } from "@/components/product-emblem";
import { ProductSubnav } from "@/components/product-subnav";
import { SectionCurve } from "@/components/section-curve";
import { products, productsHeading, type Product } from "@/content/products";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

const copy = ui.product;

/** Page title and description, from the product's approved overview. */
export function productMetadata(product: Product): Metadata {
  return {
    title: product.name,
    description: product.overview[0],
  };
}

/** One template for all three in-house products. */
export function ProductPage({ product }: { product: Product }) {
  const others = products.filter(({ slug }) => slug !== product.slug);

  return (
    <>
      <ProductSubnav slug={product.slug} name={product.name} />

      <section
        data-product-hero
        aria-labelledby="product-heading"
        className="relative isolate overflow-hidden bg-canvas pt-6 pb-14 lg:pt-10 lg:pb-24"
      >
        <HeroStrata />
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 motion-safe:animate-rise">
            <Breadcrumb
              items={[
                { label: ui.nav.home, href: routes.home },
                { label: ui.nav.products, href: routes.products },
                { label: product.name },
              ]}
            />
            <Link
              href={routes.products}
              className="nav-underline group inline-flex items-center gap-2 py-1 text-sm font-semibold"
            >
              <ArrowLeft
                aria-hidden
                className="size-4 text-accent transition-transform group-hover:-translate-x-1"
              />
              {ui.allProducts}
            </Link>
          </div>

          <div className="mt-10 max-w-4xl lg:mt-16">
            <p className="flex items-center gap-3.5 motion-safe:animate-rise">
              <ProductEmblem slug={product.slug} size="md" />
              <span className="type-eyebrow text-accent">{product.audience}</span>
            </p>
            <KineticHeading
              id="product-heading"
              text={product.name}
              delay={100}
              className="type-h1 mt-7"
            />
            <p className="type-statement mt-6 max-w-[34ch] text-muted motion-safe:animate-rise motion-safe:[animation-delay:420ms]">
              {product.tagline}
            </p>
            <div className="mt-9 motion-safe:animate-rise motion-safe:[animation-delay:520ms]">
              <GetInTouch interest={product.slug} />
            </div>
          </div>
        </div>
      </section>

      <section
        id="overview"
        aria-labelledby="overview-heading"
        className="scroll-mt-(--header-h) border-t border-line bg-ivory py-16 lg:py-28"
      >
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Choreography variant="slide-left" className="lg:col-span-4">
            <h2 id="overview-heading" className="type-h2">
              {copy.overview}
            </h2>
            <div aria-hidden className="brass-rule mt-5 w-24" />
          </Choreography>
          <div className="grid gap-6 lg:col-span-8">
            {product.overview.map((paragraph, index) => (
              <Choreography key={paragraph} delay={index * 90}>
                <p
                  className={
                    index === 0
                      ? "text-xl leading-normal font-stretch-[104%] lg:text-2xl lg:leading-[1.45]"
                      : "max-w-[68ch] text-muted"
                  }
                >
                  {paragraph}
                </p>
              </Choreography>
            ))}
          </div>
        </div>
      </section>

      <section
        id="modules"
        aria-labelledby="modules-heading"
        className="scroll-mt-(--header-h) bg-canvas py-16 lg:py-28"
      >
        <div className="wrap">
          <Choreography>
            <h2 id="modules-heading" className="type-h2">
              {copy.modules}
            </h2>
            <div aria-hidden className="brass-rule mt-5 w-24" />
          </Choreography>
          <Choreography variant="aperture" delay={100} className="mt-10 lg:mt-12">
            <ModuleExplorer modules={product.modules} label={copy.modules} />
          </Choreography>
        </div>
      </section>

      <SectionCurve from="canvas" to="obsidian" shape="swell" />
      <section
        id="business-value"
        aria-labelledby="value-heading"
        className="on-dark relative isolate scroll-mt-(--header-h) overflow-hidden bg-obsidian-900 py-16 lg:py-28"
      >
        <div className="absolute inset-0 -z-10 opacity-40">
          <LivingWaveCanvas />
        </div>
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Choreography variant="slide-left" className="lg:col-span-4">
            <h2 id="value-heading" className="type-h2">
              {copy.value}
            </h2>
            <div aria-hidden className="brass-rule mt-5 w-24" />
          </Choreography>
          <ul className="grid gap-x-10 lg:col-span-8 lg:grid-cols-2">
            {product.value.map((point, index) => (
              <li key={point}>
                <Choreography
                  variant="ledger"
                  delay={index * 80}
                  className="flex h-full items-start gap-4 py-6"
                >
                  <span
                    aria-hidden
                    className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-accent/50 text-accent"
                  >
                    <Check className="size-3.5" />
                  </span>
                  <p className="text-lg leading-snug">{point}</p>
                </Choreography>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SectionCurve from="obsidian" to="canvas" shape="ridge" flip />

      <section
        aria-labelledby="more-heading"
        className="bg-canvas py-16 lg:py-24"
      >
        <div className="wrap">
          <Choreography>
            <h2 id="more-heading" className="type-h2">
              {productsHeading}
            </h2>
          </Choreography>
          <div className="mt-10 lg:mt-12">
            <ProductCardGrid products={others} />
          </div>
        </div>
      </section>

      <ContactBand interest={product.slug} />
    </>
  );
}

/** Contour lines in the hero's corner, echoing the strata of the logo. */
function HeroStrata() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 600"
      fill="none"
      className="pointer-events-none absolute top-1/2 -right-40 -z-10 hidden size-160 -translate-y-1/2 text-gold lg:block"
    >
      {[150, 195, 240, 285].map((radius, index) => (
        <circle
          key={radius}
          cx="300"
          cy="300"
          r={radius}
          stroke="currentColor"
          strokeOpacity={0.34 - index * 0.07}
          strokeDasharray={index % 2 ? "3 9" : undefined}
          className="origin-center motion-safe:animate-orbit"
          style={{
            animationDuration: `${140 + index * 40}s`,
            animationDirection: index % 2 ? "reverse" : "normal",
          }}
        />
      ))}
    </svg>
  );
}
