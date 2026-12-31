import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Choreography } from "@/components/choreography";
import {
  CategoryIcon,
  CollaborationVisual,
} from "@/components/collaboration-visual";
import { PinnedRail } from "@/components/pinned-rail";
import { gjCategories, type GjProduct } from "@/content/gj-global";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

const entries = gjCategories.flatMap((category) =>
  category.products.map((product) => ({ product, category: category.name })),
);

/** Products with artwork lead the row. */
const cards = [
  ...entries.filter(({ product }) => product.image),
  ...entries.filter(({ product }) => !product.image),
];

/** Home page row of all GJ Global products. */
export function CollaborationsShowcase() {
  return (
    <section
      aria-labelledby="collaborations-heading"
      className="bg-ivory py-16 lg:py-28 pinned:py-0"
    >
      <PinnedRail
        count={cards.length}
        header={
          <Choreography className="wrap">
            <h2 id="collaborations-heading" className="type-h2">
              {ui.collaborationsHeading}
            </h2>
            {/* Graphite, not gold: gold marks what Hivecrest built in-house. */}
            <p className="mt-4 flex items-center gap-4 text-base font-medium text-muted lg:text-lg">
              <span aria-hidden className="h-px w-10 shrink-0 bg-graphite/60" />
              {ui.collaborationsSubtitle}
            </p>
          </Choreography>
        }
        footer={
          <Link
            href={routes.collaborations}
            className="nav-underline group mt-5 inline-flex items-center gap-2 py-1 text-base font-semibold"
          >
            {ui.viewCollaborations(cards.length)}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        }
      >
        {cards.map(({ product, category }) => (
          <ShowcaseCard
            key={product.slug}
            product={product}
            category={category}
          />
        ))}
      </PinnedRail>
    </section>
  );
}

function ShowcaseCard({
  product,
  category,
}: {
  product: GjProduct;
  category: string;
}) {
  return (
    <li className="group relative w-(--rail-card) shrink-0 snap-start rounded-xl has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent">
      <CollaborationVisual
        product={product}
        category={category}
        sizes="(min-width: 64rem) 22rem, 24rem"
      />
      <p className="mt-4 flex items-center gap-2 text-[0.8125rem] text-muted">
        <CategoryIcon category={category} className="size-4 shrink-0" />
        {category}
      </p>
      <h3 className="mt-1.5 text-lg leading-snug font-semibold">
        {product.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm text-muted">
        {product.description}
      </p>
      <Link
        href={`${routes.collaborations}#${product.slug}`}
        className="mt-3 inline-block text-sm font-semibold underline decoration-line decoration-1 underline-offset-[0.3em] transition-colors outline-none group-hover:decoration-foreground after:absolute after:inset-0"
      >
        {ui.readMore}
        <span className="sr-only">: {product.name}</span>
      </Link>
    </li>
  );
}
