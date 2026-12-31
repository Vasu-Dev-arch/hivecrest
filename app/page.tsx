import { ContactBand } from "@/components/contact-band";
import { GetInTouch } from "@/components/get-in-touch";
import { ProductCardGrid } from "@/components/product-card";
import { Section } from "@/components/section";
import { company } from "@/content/company";
import { products, productsHeading } from "@/content/products";

// Stage 2 completes the hero and adds the GJ Global, company and founder sections.
export default function HomePage() {
  return (
    <>
      <Section
        heading={company.tagline}
        headingLevel={1}
        intro={company.about.sentences[0]}
      >
        <GetInTouch />
      </Section>
      <Section id="products" surface={800} heading={productsHeading}>
        <ProductCardGrid products={products} />
      </Section>
      <ContactBand surface={900} />
    </>
  );
}
