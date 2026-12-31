import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function ProductCard({
  product,
  showSummary = false,
  className = "",
}) {
  const cardClass = `group flex flex-col overflow-hidden rounded-[12px] border border-line bg-canvas transition-colors duration-200 hover:border-gold ${className}`;

  const topVisual = product.imageMeta ? (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-white">
      <Image
        src={product.imageMeta.src}
        alt={product.name}
        width={product.imageMeta.width}
        height={product.imageMeta.height}
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 92vw"
        style={{ clipPath: "inset(5.5% 4.5% 5.5% 4.5%)" }}
        className="h-full w-full object-contain scale-[1.12] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.16] motion-reduce:transition-none"
      />
    </div>
  ) : (
    <div className="flex aspect-[16/10] w-full flex-col justify-end border-b border-line bg-stone p-5 sm:p-6">
      <p className="text-xs font-medium text-gold-text">{product.domain}</p>
      <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
        {product.name}
      </p>
    </div>
  );

  if (!showSummary) {
    return (
      <Link href={`/collaboration#${product.slug}`} className={cardClass}>
        {topVisual}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-gold-text">
              {product.name}
            </h3>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-gold-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <article className={cardClass}>
      {topVisual}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-xs font-medium text-gold-text">{product.domain}</p>
          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink">
            {product.name}
          </h3>
          <p className="mt-2.5 text-sm leading-6 text-body">
            {product.summary}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-line">
          <Link
            href="/?product=collaboration#contact"
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-medium text-ink transition-colors hover:text-gold-text"
          >
            <span>Enquire</span>
            <ArrowRight className="h-4 w-4 text-gold-text" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
