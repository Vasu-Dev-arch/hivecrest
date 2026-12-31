import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { company } from "@/content/company";
import { ui } from "@/content/ui";

export const metadata: Metadata = {
  title: ui.nav.contact,
  description: `${ui.cta}: ${company.legalName}, ${company.address}. ${company.email}`,
};

export default function ContactPage() {
  return <ContactSection headingLevel={1} />;
}
