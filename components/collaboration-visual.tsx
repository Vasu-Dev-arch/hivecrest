import {
  Building2,
  CarFront,
  ConciergeBell,
  GraduationCap,
  Layers,
  ShoppingBag,
  SquareParking,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { GjProduct } from "@/content/gj-global";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

const categoryIcons: Record<string, LucideIcon> = {
  "Education Management": GraduationCap,
  "HR & Workforce Management": UserRound,
  "Retail & Commerce": ShoppingBag,
  "Asset & Facility Management": Building2,
  Automotive: CarFront,
  "Smart Parking": SquareParking,
  "Hospitality & Guest Services": ConciergeBell,
};

export function CategoryIcon({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const Icon = categoryIcons[category] ?? Layers;
  return <Icon aria-hidden className={className} />;
}

/**
 * The framed picture on every GJ Global card. Products without artwork get their icon
 * and name, laid out like the supplied images. Put `group` on the card for the hover.
 */
export function CollaborationVisual({
  product,
  category,
  sizes,
  className,
}: {
  product: GjProduct;
  category: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "relative aspect-16/10 overflow-hidden rounded-xl border border-line bg-white transition-colors group-hover:border-graphite",
        className,
      )}
    >
      {product.image ? (
        // The supplied files have a dark frame baked in. The scale crops it away.
        <Image
          src={product.image}
          alt={ui.productPreview(product.name)}
          width={1500}
          height={1000}
          sizes={sizes}
          className="size-full scale-118 object-cover transition-transform duration-300 group-hover:scale-122"
        />
      ) : (
        // A drafting plate: the same frame for every product without artwork.
        <div aria-hidden className="size-full bg-ivory">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgb(91_84_77/0.28)_0.6px,transparent_1.3px)] bg-size-[0.875rem_0.875rem] mask-[radial-gradient(closest-side,transparent_38%,black)]" />
          {[
            "top-3 left-3 border-t border-l",
            "top-3 right-3 border-t border-r",
            "bottom-3 left-3 border-b border-l",
            "right-3 bottom-3 border-r border-b",
          ].map((corner) => (
            <span
              key={corner}
              className={cx("absolute size-3 border-graphite/70", corner)}
            />
          ))}
          <div className="relative flex size-full flex-col items-center justify-center gap-3 p-5 text-center transition-transform duration-300 group-hover:scale-104">
            <span className="grid size-12 place-items-center rounded-full border border-graphite/40 bg-white text-graphite">
              <CategoryIcon category={category} className="size-5" />
            </span>
            <span>
              <span className="block text-2xl leading-tight font-semibold tracking-[-0.02em]">
                {product.name}
              </span>
              <span className="mt-1.5 block text-[0.6875rem] leading-snug font-semibold tracking-[0.08em] text-muted uppercase">
                {product.type}
              </span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
