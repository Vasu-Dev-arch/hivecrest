import { partnerProducts } from "@/data/partnerProducts";
import ProductCard from "@/components/ProductCard";
import HashHighlighter from "@/components/HashHighlighter";

export default function PartnerCatalog() {
  return (
    <>
      <HashHighlighter />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {partnerProducts.map((p) => (
          <div
            key={p.slug}
            id={p.slug}
            className="scroll-mt-24 rounded-[12px] transition-shadow duration-300"
          >
            <ProductCard product={p} showSummary={true} className="h-full" />
          </div>
        ))}
      </div>
    </>
  );
}
