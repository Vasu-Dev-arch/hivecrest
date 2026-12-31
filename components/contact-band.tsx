import { EmailLink } from "@/components/email-link";
import { GetInTouch } from "@/components/get-in-touch";
import { company } from "@/content/company";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

type ContactBandProps = {
  surface?: 900 | 800;
  /** Slug that preselects the form's "Interested in" field. */
  interest?: string;
  /** `neutral` on GJ Global pages. */
  tone?: "gold" | "neutral";
};

/** Closes every page except Contact. */
export function ContactBand({
  surface = 800,
  interest,
  tone,
}: ContactBandProps) {
  return (
    <section
      aria-label={ui.contact}
      className={cx(
        "py-16 lg:py-28",
        surface === 800 ? "bg-obsidian-800" : "bg-obsidian-900",
      )}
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
        <GetInTouch interest={interest} tone={tone} className="self-start lg:self-auto" />
      </div>
    </section>
  );
}
