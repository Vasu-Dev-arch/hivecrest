import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Choreography } from "@/components/choreography";
import { ProductEmblem } from "@/components/product-emblem";
import { productPath, type Product } from "@/content/products";
import { ui } from "@/content/ui";

/** Lays product cards out so their rows line up whatever the name length. */
export function ProductCardGrid({ products }: { products: readonly Product[] }) {
  return (
    <Choreography
      as="ul"
      variant="cascade"
      className="grid gap-6 lg:auto-cols-fr lg:grid-flow-col lg:grid-rows-[repeat(5,auto)]"
    >
      {products.map((product) => (
        // The reveal moves the <li>, so hover effects live on the card inside it.
        <li key={product.slug} className="grid lg:row-span-5 lg:grid-rows-subgrid">
          <ProductCard product={product} />
        </li>
      ))}
    </Choreography>
  );
}

/** An in-house product: emblem, who it is for, name and tagline. The whole card is the link. */
function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative grid content-start overflow-hidden rounded-xl border border-line bg-white p-6 transition-[border-color,box-shadow,translate] duration-300 ease-settle hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_28px_48px_-32px_rgb(17_17_19/0.4)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent lg:row-span-5 lg:grid-rows-subgrid lg:p-8">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-settle group-hover:scale-x-100"
      />
      <ProductEmblem
        slug={product.slug}
        size="md"
        className="transition-transform duration-300 ease-settle group-hover:-rotate-3 group-hover:scale-105"
      />
      <p className="type-eyebrow mt-7 text-accent">{product.audience}</p>
      <h3 className="type-h3 mt-3">{product.name}</h3>
      <p className="mt-3 text-base text-muted">{product.tagline}</p>
      <Link
        href={productPath(product)}
        className="mt-8 self-end text-base font-semibold outline-none after:absolute after:inset-0"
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
