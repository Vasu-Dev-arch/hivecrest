import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Choreography } from "@/components/choreography";
import {
  CategoryIcon,
  CollaborationVisual,
} from "@/components/collaboration-visual";
import { HashHighlighter } from "@/components/hash-highlighter";
import {
  gjCategories,
  type GjCategory,
  type GjProduct,
} from "@/content/gj-global";
import { ui } from "@/content/ui";
import { contactHref } from "@/lib/routes";

/** All GJ Global products, grouped into their categories. */
export function CollaborationCatalog() {
  return (
    <div className="bg-ivory pt-10 pb-16 lg:pt-14 lg:pb-24">
      <HashHighlighter />
      <div className="wrap divide-y divide-line">
        {gjCategories.map((category) => (
          <CategoryRow key={category.name} category={category} />
        ))}
      </div>
    </div>
  );
}

function CategoryRow({ category }: { category: GjCategory }) {
  return (
    <section
      id={category.slug}
      aria-label={category.name}
      className="grid scroll-mt-(--header-h) gap-6 py-10 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-12 lg:py-14"
    >
      <div className="lg:col-span-3">
        <Choreography
          variant="slide-left"
          className="flex items-center gap-3 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:flex-col lg:items-start lg:gap-4"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-graphite/40 bg-white text-graphite">
            <CategoryIcon category={category.name} className="size-5" />
          </span>
          <h2 className="type-h3">{category.name}</h2>
        </Choreography>
      </div>
      <ul className="grid gap-6 lg:col-span-9">
        {category.products.map((product) => (
          // The id sits outside the reveal, whose offset would throw off anchor links.
          <li
            key={product.slug}
            id={product.slug}
            className="scroll-mt-[calc(var(--header-h)+2rem)] rounded-xl outline-offset-4 data-highlighted:outline-2 data-highlighted:outline-accent"
          >
            <Choreography variant="aperture">
              <CatalogCard product={product} category={category.name} />
            </Choreography>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CatalogCard({
  product,
  category,
}: {
  product: GjProduct;
  category: string;
}) {
  return (
    <article className="group grid gap-6 rounded-xl border border-line bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-graphite/60 hover:shadow-[0_24px_44px_-32px_rgb(17_17_19/0.35)] min-[40rem]:grid-cols-[2fr_3fr] min-[40rem]:items-center lg:gap-10 lg:p-5">
      <CollaborationVisual
        product={product}
        category={category}
        sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 45vw, 100vw"
      />
      <div className="px-1 pb-2 min-[40rem]:py-2 min-[40rem]:pr-4">
        <h3 className="type-h3">{product.name}</h3>
        <p className="mt-1 text-base font-medium text-muted">{product.type}</p>
        <p className="mt-3 text-base text-muted">{product.description}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <span className="rounded-sm border border-line px-2 py-0.5 text-[0.8125rem] font-medium text-muted">
            {ui.gjTag}
          </span>
          <Link
            href={contactHref(product.slug)}
            className="nav-underline inline-flex items-center gap-2 py-1 text-base font-semibold"
          >
            {ui.enquire}
            <span className="sr-only">: {product.name}</span>
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
