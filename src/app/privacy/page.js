import Link from "next/link";
import Navbar from "@/components/Navbar";
import { SiteFooter } from "@/components/ContactFooter";
import { companyInfo } from "@/data/siteContent";

export const metadata = {
  title: "Privacy Policy | Hivecrest Technologies",
  description: `Privacy policy notice for ${companyInfo.name}.`,
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main className="bg-canvas pt-14 pb-20 lg:pt-28 lg:pb-32">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-xs uppercase tracking-[0.14em] text-body flex flex-wrap items-center gap-x-2 gap-y-1.5"
          >
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold-text">Privacy Policy</span>
          </nav>

          <h1 className="mt-8 font-display text-3xl md:text-5xl font-semibold tracking-[-0.035em] text-ink">
            Privacy Policy
          </h1>

          <div className="mt-8 max-w-[65ch] space-y-5 border-t border-line pt-8 text-base leading-7 text-body">
            <p>
              The updated privacy policy document for {companyInfo.name} is
              being prepared for publication on this page.
            </p>
            <p>
              For privacy-related enquiries in the meantime, please contact us
              at{" "}
              <a
                href={`mailto:${companyInfo.contact.email}`}
                className="font-medium text-ink underline underline-offset-4 hover:text-gold-text transition-colors break-all sm:break-normal"
              >
                {companyInfo.contact.email}
              </a>{" "}
              or by post at {companyInfo.contact.address}.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
