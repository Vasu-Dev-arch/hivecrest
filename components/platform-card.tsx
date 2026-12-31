import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Choreography } from "@/components/choreography";
import { ProductEmblem } from "@/components/product-emblem";
import { platforms, type Platform } from "@/content/home";
import { productPath } from "@/content/products";
import { ui } from "@/content/ui";

/** Home "Our Works": what each platform does, in cards whose rows line up. */
export function PlatformCardGrid() {
  return (
    <Choreography
      as="ul"
      variant="cascade"
      // The cards' subgrids inherit the row gap, so it is dropped once they sit side by side.
      className="grid gap-6 lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-y-0"
    >
      {platforms.map((platform) => (
        // The reveal moves the <li>, so hover effects live on the card inside it.
        <li
          key={platform.product.slug}
          className="grid lg:row-span-5 lg:grid-rows-subgrid"
        >
          <PlatformCard {...platform} />
        </li>
      ))}
    </Choreography>
  );
}

/** The whole card is the link. */
function PlatformCard({ product, summary, capabilities }: Platform) {
  const modules = product.modules.filter(({ slug }) =>
    capabilities.includes(slug),
  );

  return (
    <article className="group relative grid content-start overflow-hidden rounded-xl border border-line bg-white p-6 transition-[border-color,box-shadow,translate] duration-300 ease-settle hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_28px_48px_-32px_rgb(17_17_19/0.4)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent lg:row-span-5 lg:grid-rows-subgrid">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-settle group-hover:scale-x-100"
      />
      <div className="flex items-center gap-3">
        <ProductEmblem slug={product.slug} size="sm" />
        <p className="type-eyebrow text-accent">{product.audience}</p>
      </div>
      <h3 className="type-h3 mt-4 lg:text-[1.375rem]">{product.name}</h3>
      <p className="mt-2 text-base leading-normal text-muted">{summary}</p>
      <ul
        aria-label={ui.product.modules}
        className="mt-4 flex flex-wrap content-start gap-1.5"
      >
        {modules.map(({ slug, name }) => (
          <li
            key={slug}
            className="rounded-full border border-line bg-canvas px-2.5 py-1 text-xs leading-normal font-medium text-muted"
          >
            {name}
          </li>
        ))}
      </ul>
      <Link
        href={productPath(product)}
        className="mt-5 self-end text-base font-semibold outline-none after:absolute after:inset-0"
      >
        {ui.exploreProduct}
        <span className="sr-only">: {product.name}</span>
        <ArrowRight
          aria-hidden
          className="ml-2 inline size-4 text-accent transition-transform group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}
