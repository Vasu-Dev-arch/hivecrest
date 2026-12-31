import { Mail, MapPin, type LucideIcon } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Choreography } from "@/components/choreography";
import { CopyEmail } from "@/components/copy-email";
import { EmailLink } from "@/components/email-link";
import { EnquiryForm, type InterestGroup } from "@/components/enquiry-form";
import { company } from "@/content/company";
import { gjGlobal, gjProducts } from "@/content/gj-global";
import { products } from "@/content/products";
import { ui } from "@/content/ui";

const toOption = ({ slug, name }: { slug: string; name: string }) => ({
  value: slug,
  label: name,
});

const interests: InterestGroup[] = [
  { label: ui.form.hivecrestGroup, options: products.map(toOption) },
  {
    label: ui.form.gjGroup,
    options: [
      { value: gjGlobal.slug, label: gjGlobal.title },
      ...gjProducts.map(toOption),
    ],
  },
];

/** Contact details beside the enquiry form. Closes Home and is the Contact page. */
export function ContactSection({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const headingId = useId();
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section
      aria-labelledby={headingId}
      className="bg-ivory py-16 lg:py-28"
    >
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:col-span-5">
          <Choreography>
            <Heading id={headingId} className="type-h2">
              {ui.cta}
            </Heading>
            <div aria-hidden className="brass-rule mt-5 w-24" />
          </Choreography>
          <Choreography delay={80}>
            <dl className="mt-8 divide-y divide-line border-y border-line text-base">
              <Detail icon={MapPin} label={ui.address}>
                {company.address}
              </Detail>
              <Detail icon={Mail} label={ui.email}>
                <span className="flex flex-wrap items-center justify-between gap-3">
                  <EmailLink />
                  <CopyEmail />
                </span>
              </Detail>
            </dl>
          </Choreography>
        </div>

        <Choreography variant="aperture" delay={120} className="lg:col-span-7">
          <EnquiryForm interests={interests} />
        </Choreography>
      </div>
    </section>
  );
}

function Detail({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="py-5">
      <dt className="flex items-center gap-3 text-sm font-medium text-accent">
        <Icon aria-hidden className="size-4" />
        {label}
      </dt>
      <dd className="mt-1 pl-7 font-medium">{children}</dd>
    </div>
  );
}
