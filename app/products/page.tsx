import { ArrowDown, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { buttonClass } from "@/components/button-class";
import { Choreography } from "@/components/choreography";
import { ContactBand } from "@/components/contact-band";
import { KineticHeading } from "@/components/kinetic-heading";
import { LivingWaveCanvas } from "@/components/living-wave-canvas";
import { ProductSchematic } from "@/components/product-schematic";
import { SectionCurve } from "@/components/section-curve";
import { company } from "@/content/company";
import {
  productPath,
  products,
  productsHeading,
  type Product,
} from "@/content/products";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: ui.nav.products,
  description: `${products.map(({ name }) => name).join(", ")}: the in-house products of ${company.legalName}.`,
};

const numbered = products.map((product, index) => ({
  product,
  number: String(index + 1).padStart(2, "0"),
}));

export default function ProductsPage() {
  return (
    <>
      <section
        aria-labelledby="products-heading"
        className="on-dark relative isolate overflow-hidden bg-obsidian-900 pt-8 pb-14 lg:pt-12 lg:pb-20"
      >
        <div className="absolute inset-0 -z-10 opacity-45">
          <LivingWaveCanvas />
        </div>

        <div className="wrap">
          <Breadcrumb
            items={[
              { label: ui.nav.home, href: routes.home },
              { label: ui.nav.products },
            ]}
            className="motion-safe:animate-rise"
          />
          <KineticHeading
            id="products-heading"
            text={productsHeading}
            delay={80}
            className="type-h1 mt-10 lg:mt-14 lg:text-[5rem] lg:leading-none"
          />
          <div
            aria-hidden
            className="brass-rule mt-7 w-32 motion-safe:animate-rise motion-safe:[animation-delay:260ms]"
          />

          <nav
            aria-label={ui.productIndex}
            className="mt-12 motion-safe:animate-rise motion-safe:[animation-delay:360ms] lg:mt-16"
          >
            <ol className="grid border-t border-line lg:grid-cols-3 lg:border-t-0">
              {numbered.map(({ product, number }) => (
                <li
                  key={product.slug}
                  className="border-b border-line lg:border-t lg:border-b-0 lg:not-first:border-l"
                >
                  <a
                    href={`#${product.slug}`}
                    className="group flex h-full items-start gap-4 py-5 transition-colors hover:bg-white/4 lg:flex-col lg:gap-5 lg:px-6 lg:py-7"
                  >
                    <span className="text-sm font-semibold text-accent tabular-nums lg:text-base">
                      {number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg leading-snug font-semibold font-stretch-[110%]">
                        {product.name}
                      </span>
                      <span className="mt-1 block text-sm text-muted">
                        {product.audience}
                      </span>
                    </span>
                    <ArrowDown
                      aria-hidden
                      className="mt-1 size-4 shrink-0 text-accent transition-transform group-hover:translate-y-1"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>
      <SectionCurve from="obsidian" to="ivory" shape="dip" />

      {numbered.map(({ product, number }, index) => (
        <ProductRow
          key={product.slug}
          product={product}
          number={number}
          reversed={index % 2 === 1}
        />
      ))}

      <ContactBand />
    </>
  );
}

function ProductRow({
  product,
  number,
  reversed,
}: {
  product: Product;
  number: string;
  reversed: boolean;
}) {
  const headingId = `${product.slug}-heading`;

  return (
    <section
      id={product.slug}
      aria-labelledby={headingId}
      className={cx(
        "scroll-mt-(--header-h) overflow-x-clip py-16 lg:py-28",
        reversed ? "bg-canvas" : "bg-ivory",
      )}
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Choreography
          variant={reversed ? "slide-right" : "slide-left"}
          className={cx(reversed && "lg:order-2")}
        >
          <p className="flex flex-wrap items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold text-base font-semibold text-accent tabular-nums">
              {number}
            </span>
            <span className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm leading-snug font-medium">
              {product.audience}
            </span>
          </p>
          <h2 id={headingId} className="type-h2 mt-7">
            {product.name}
          </h2>
          <div aria-hidden className="brass-rule mt-5 w-24" />
          <p className="mt-6 text-lg leading-snug font-medium lg:text-xl">
            {product.tagline}
          </p>
          <p className="mt-4 max-w-[62ch] text-base text-muted">
            {product.overview[0]}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href={productPath(product)}
              className={buttonClass("group h-12 px-7 text-base")}
            >
              {ui.exploreProduct}
              <span className="sr-only">: {product.name}</span>
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <span className="text-sm text-muted">
              {ui.moduleCount(product.modules.length)}
            </span>
          </div>
        </Choreography>

        <Choreography variant="aperture" delay={120}>
          <ProductSchematic product={product} />
        </Choreography>
      </div>
    </section>
  );
}
