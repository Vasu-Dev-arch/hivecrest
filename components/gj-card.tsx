import type { GjProduct } from "@/content/gj-global";
import { ui } from "@/content/ui";

/** A GJ Global collaboration product: graphite, tagged and deliberately not a link. */
export function GjCard({ product }: { product: GjProduct }) {
  return (
    <li className="flex flex-col items-start rounded-sm border border-graphite p-6">
      <h3 className="type-h3">{product.name}</h3>
      <p className="mt-1 text-base text-graphite-light">{product.type}</p>
      <p className="mt-4 text-base text-muted">{product.description}</p>
      <p className="mt-auto pt-6">
        <span className="inline-block rounded-sm border border-graphite px-2 py-0.5 text-[0.8125rem] font-medium text-graphite-light">
          {ui.gjTag}
        </span>
      </p>
    </li>
  );
}
