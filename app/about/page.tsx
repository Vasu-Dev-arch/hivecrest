import { CompanyIntro } from "@/components/company-intro";
import { ContactBand } from "@/components/contact-band";
import { FounderMessage } from "@/components/founder-message";
import { VisionMission } from "@/components/vision-mission";

export default function AboutPage() {
  return (
    <>
      <CompanyIntro headingLevel={1} />
      <VisionMission />
      <FounderMessage />
      <ContactBand />
    </>
  );
}
