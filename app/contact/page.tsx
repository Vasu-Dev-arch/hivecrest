import { EmailLink } from "@/components/email-link";
import { Section } from "@/components/section";
import { company } from "@/content/company";
import { ui } from "@/content/ui";

// Stage 4 adds the enquiry form.
export default function ContactPage() {
  return (
    <Section heading={ui.cta} headingLevel={1}>
      <p className="type-h3">
        <EmailLink />
      </p>
      <address className="mt-4 text-muted not-italic">{company.address}</address>
    </Section>
  );
}
