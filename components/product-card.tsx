import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { productPath, type Product } from "@/content/products";
import { ui } from "@/content/ui";

/** Lays product cards out so their rows line up whatever the name length. */
export function ProductCardGrid({ products }: { products: readonly Product[] }) {
  return (
    <ul className="grid gap-6 lg:auto-cols-fr lg:grid-flow-col lg:grid-rows-[repeat(5,auto)]">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </ul>
  );
}

/** An in-house product. The whole card is the link. */
function ProductCard({ product }: { product: Product }) {
  return (
    <li className="group relative grid content-start rounded-xl border border-line bg-white p-6 transition-colors hover:border-gold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent lg:row-span-5 lg:grid-rows-subgrid lg:gap-y-0 lg:p-8">
      <p className="type-eyebrow text-accent">{product.audience}</p>
      <h3 className="type-h3 mt-4">{product.name}</h3>
      <p className="mt-3 text-base text-muted">{product.tagline}</p>
      <p className="mt-8 text-sm text-muted">
        {ui.moduleCount(product.modules.length)}
      </p>
      <Link
        href={productPath(product)}
        className="mt-3 text-base font-semibold outline-none after:absolute after:inset-0"
      >
        {ui.exploreProduct}
        <span className="sr-only">: {product.name}</span>
        <ArrowRight
          aria-hidden
          className="ml-2 inline size-4 text-accent transition-transform group-hover:translate-x-1"
        />
      </Link>
    </li>
  );
}
