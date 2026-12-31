import {
  Building2,
  ConciergeBell,
  GraduationCap,
  Layers,
  ShoppingBag,
  SquareParking,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { GjProduct } from "@/content/gj-global";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

const categoryIcons: Record<string, LucideIcon> = {
  "Education Management": GraduationCap,
  "HR & Workforce Management": Users,
  "Retail & Commerce": ShoppingBag,
  "Asset & Facility Management": Building2,
  Automotive: Wrench,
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
        "aspect-16/10 overflow-hidden rounded-xl border border-line bg-white transition-colors group-hover:border-muted",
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
        <div
          aria-hidden
          className="flex size-full flex-col items-center justify-center gap-3 p-4 text-center transition-transform duration-300 group-hover:scale-104"
        >
          <span className="grid size-12 place-items-center rounded-full border border-line bg-ivory text-muted">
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
      )}
    </div>
  );
}
