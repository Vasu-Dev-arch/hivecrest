import { CollaborationCatalog } from "@/components/collaboration-catalog";
import { ContactBand } from "@/components/contact-band";
import { Section } from "@/components/section";
import { gjGlobal } from "@/content/gj-global";

export default function CollaborationsPage() {
  return (
    <>
      <Section
        tone="neutral"
        eyebrow={gjGlobal.eyebrow}
        heading={gjGlobal.heading}
        headingLevel={1}
        intro={gjGlobal.intro.join(" ")}
      />
      <CollaborationCatalog />
      <ContactBand interest={gjGlobal.slug} />
    </>
  );
}
