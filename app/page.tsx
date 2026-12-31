import type { Metadata } from "next";
import { CollaborationsShowcase } from "@/components/collaborations-showcase";
import { CompanyIntro } from "@/components/company-intro";
import { ContactSection } from "@/components/contact-section";
import { FounderTeaser } from "@/components/founder-teaser";
import { Hero } from "@/components/hero";
import { PlatformCardGrid } from "@/components/platform-card";
import { Section } from "@/components/section";
import { SectionCurve } from "@/components/section-curve";
import { VisionMission } from "@/components/vision-mission";
import { company } from "@/content/company";
import { hero, works } from "@/content/home";
import { productsHeading } from "@/content/products";

export const metadata: Metadata = {
  title: { absolute: company.legalName },
  description: `${hero.heading} ${hero.intro}`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section
        id="products"
        surface="ivory"
        eyebrow={works.eyebrow}
        heading={productsHeading}
        intro={works.intro}
      >
        <PlatformCardGrid />
      </Section>
      <CompanyIntro condensed />
      <SectionCurve from="canvas" to="obsidian" shape="swell" />
      <VisionMission />
      <SectionCurve from="obsidian" to="ivory" shape="dip" tone="graphite" />
      <CollaborationsShowcase />
      <SectionCurve from="ivory" to="obsidian" shape="ridge" flip />
      <FounderTeaser />
      <SectionCurve from="obsidian" to="ivory" shape="swell" flip />
      <ContactSection />
    </>
  );
}
