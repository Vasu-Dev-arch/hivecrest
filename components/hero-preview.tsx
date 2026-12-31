import Image from "next/image";
import { previewScreens } from "@/components/preview-screens";
import { PreviewWindow } from "@/components/preview-window";
import { ProductEmblem } from "@/components/product-emblem";
import { previewSlides } from "@/content/home";
import { ui } from "@/content/ui";

/** The hero's browser window: one page per product, as listed in content/home.ts. */
export function HeroPreview({ className }: { className?: string }) {
  const slides = previewSlides.map(({ product, tab, screenshot }) => {
    const Screen = previewScreens[product.slug];

    return {
      id: product.slug,
      tab,
      icon: <ProductEmblem slug={product.slug} size="xs" />,
      screen: screenshot ? (
        // Eager, because a page waiting outside the window would load only as it slides in.
        <Image
          src={screenshot}
          alt={ui.productPreview(product.name)}
          fill
          loading="eager"
          sizes="(min-width: 80rem) 36rem, (min-width: 64rem) 48vw, 100vw"
          className="object-cover object-top"
        />
      ) : (
        <div role="img" aria-label={ui.preview(product.name)} className="size-full">
          <Screen title={tab} />
        </div>
      ),
    };
  });

  return <PreviewWindow slides={slides} className={className} />;
}
