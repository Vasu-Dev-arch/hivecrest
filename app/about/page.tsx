import type { Metadata } from "next";
import { CompanyIntro } from "@/components/company-intro";
import { ContactBand } from "@/components/contact-band";
import { FounderMessage } from "@/components/founder-message";
import { SectionCurve } from "@/components/section-curve";
import { VisionMission } from "@/components/vision-mission";
import { company } from "@/content/company";

export const metadata: Metadata = {
  title: company.about.heading,
  description: company.about.sentences.join(" "),
};

export default function AboutPage() {
  return (
    <>
      <CompanyIntro headingLevel={1} />
      <SectionCurve from="canvas" to="obsidian" shape="swell" />
      <VisionMission />
      <SectionCurve from="obsidian" to="canvas" shape="dip" flip />
      <FounderMessage />
      <ContactBand />
    </>
  );
}
