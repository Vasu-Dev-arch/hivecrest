import { ContactBand } from "@/components/contact-band";
import { Section } from "@/components/section";
import { company } from "@/content/company";

// Stage 2 adds vision, mission, credentials and the founder's message.
export default function AboutPage() {
  return (
    <>
      <Section
        heading={company.about.heading}
        headingLevel={1}
        intro={company.about.sentences.join(" ")}
      />
      <ContactBand />
    </>
  );
}
