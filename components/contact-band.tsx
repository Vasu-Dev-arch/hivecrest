import { EmailLink } from "@/components/email-link";
import { GetInTouch } from "@/components/get-in-touch";
import { company } from "@/content/company";
import { ui } from "@/content/ui";

type ContactBandProps = {
  /** Slug that preselects the form's "Interested in" field. */
  interest?: string;
};

/** Closes every page that doesn't show the enquiry form itself. */
export function ContactBand({ interest }: ContactBandProps) {
  return (
    <section
      aria-label={ui.nav.contact}
      className="border-t border-line bg-ivory py-16 lg:py-24"
    >
      <div className="wrap flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="type-h2">
            {/* Scales down so the part before the @ always fits on one line. */}
            <EmailLink className="text-[min(1em,6.9vw)]" />
          </p>
          <address className="mt-5 text-muted not-italic">
            {company.address}
          </address>
        </div>
        <GetInTouch interest={interest} className="self-start lg:self-auto" />
      </div>
    </section>
  );
}
