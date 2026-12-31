import { ContactBand } from "@/components/contact-band";
import { Section } from "@/components/section";
import { gjGlobal } from "@/content/gj-global";

// Stage 2 adds the seven category rows.
export default function GjGlobalPortfolioPage() {
  return (
    <>
      <Section
        tone="graphite"
        eyebrow={gjGlobal.eyebrow}
        heading={gjGlobal.heading}
        headingLevel={1}
        intro={gjGlobal.intro.join(" ")}
      />
      <ContactBand interest={gjGlobal.slug} tone="neutral" />
    </>
  );
}
