import { Choreography } from "@/components/choreography";
import { CollaborationsShowcase } from "@/components/collaborations-showcase";
import { CompanyIntro } from "@/components/company-intro";
import { ContactSection } from "@/components/contact-section";
import { FounderTeaser } from "@/components/founder-teaser";
import { Hero } from "@/components/hero";
import { ProductCardGrid } from "@/components/product-card";
import { Section } from "@/components/section";
import { VisionMission } from "@/components/vision-mission";
import { products, productsHeading } from "@/content/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section id="products" surface="ivory" heading={productsHeading}>
        <Choreography variant="aperture">
          <ProductCardGrid products={products} />
        </Choreography>
      </Section>
      <CompanyIntro />
      <VisionMission />
      <CollaborationsShowcase />
      <FounderTeaser />
      <ContactSection />
    </>
  );
}
