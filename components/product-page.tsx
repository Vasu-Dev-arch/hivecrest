import { ContactBand } from "@/components/contact-band";
import { GetInTouch } from "@/components/get-in-touch";
import { Section } from "@/components/section";
import type { Product } from "@/content/products";

/** One template for all three in-house products. Stage 3 adds the body sections. */
export function ProductPage({ product }: { product: Product }) {
  return (
    <>
      <Section
        eyebrow={product.audience}
        heading={product.name}
        headingLevel={1}
        intro={product.tagline}
      >
        <GetInTouch interest={product.slug} />
      </Section>
      <ContactBand interest={product.slug} />
    </>
  );
}
