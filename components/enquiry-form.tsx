"use client";

import { ArrowRight, Mail, Pencil } from "lucide-react";
import { useSearchParams } from "next/navigation";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { buttonClass } from "@/components/button-class";
import { company } from "@/content/company";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

export type InterestGroup = {
  label: string;
  options: readonly { value: string; label: string }[];
};

type Enquiry = {
  name: string;
  email: string;
  organization: string;
  interest: string;
  message: string;
};

const copy = ui.form;

const fieldClass =
  "mt-1.5 block w-full rounded-md border border-field bg-white px-3.5 py-3 text-base font-normal text-foreground transition-colors focus:border-foreground";

/**
 * Enquiry form. The site has no mail service yet, so it hands the finished enquiry to
 * the visitor's own email app and never claims to have sent anything.
 */
export function EnquiryForm({
  interests,
}: {
  interests: readonly InterestGroup[];
}) {
  return (
    // The query string isn't known while prerendering; until then nothing is preselected.
    <Suspense fallback={<EnquiryCard interests={interests} initialInterest="" />}>
      <EnquiryCardFromUrl interests={interests} />
    </Suspense>
  );
}

function EnquiryCardFromUrl({
  interests,
}: {
  interests: readonly InterestGroup[];
}) {
  const requested = useSearchParams().get("interest") ?? "";
  const initialInterest = findLabel(interests, requested) ? requested : "";

  return (
    <EnquiryCard
      key={initialInterest}
      interests={interests}
      initialInterest={initialInterest}
    />
  );
}

function EnquiryCard({
  interests,
  initialInterest,
}: {
  interests: readonly InterestGroup[];
  initialInterest: string;
}) {
  const [enquiry, setEnquiry] = useState<Enquiry>();
  const [isReviewing, setIsReviewing] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Announce each step after the first, since the button that caused it is gone.
  useEffect(() => {
    if (enquiry) headingRef.current?.focus();
  }, [enquiry, isReviewing]);

  function review(data: FormData) {
    const read = (field: keyof Enquiry) => String(data.get(field) ?? "").trim();
    setEnquiry({
      name: read("name"),
      email: read("email"),
      organization: read("organization"),
      interest: read("interest"),
      message: read("message"),
    });
    setIsReviewing(true);
  }

  return (
    <div className="rounded-xl border border-line bg-white p-6 text-base lg:p-8">
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="type-h3 scroll-mt-[calc(var(--header-h)+3rem)] outline-none"
      >
        {isReviewing ? copy.reviewTitle : copy.title}
      </h3>
      <p className="mt-2 text-sm text-muted">
        {isReviewing ? copy.reviewHint(company.email) : copy.hint}
      </p>

      {isReviewing && enquiry ? (
        <Review
          enquiry={enquiry}
          interest={findLabel(interests, enquiry.interest) ?? copy.general}
          onEdit={() => setIsReviewing(false)}
        />
      ) : (
        <form action={review} className="mt-7 grid gap-5 lg:grid-cols-2">
          <Field label={copy.name} mark="required">
            <input
              name="name"
              required
              maxLength={120}
              autoComplete="name"
              defaultValue={enquiry?.name}
              className={fieldClass}
            />
          </Field>
          <Field label={copy.email} mark="required">
            <input
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              defaultValue={enquiry?.email}
              className={fieldClass}
            />
          </Field>
          <Field label={copy.organization} mark="optional">
            <input
              name="organization"
              maxLength={160}
              autoComplete="organization"
              defaultValue={enquiry?.organization}
              className={fieldClass}
            />
          </Field>
          <Field label={copy.interest}>
            <select
              name="interest"
              defaultValue={enquiry?.interest ?? initialInterest}
              className={cx(fieldClass, "h-12.5 py-0")}
            >
              <option value="">{copy.general}</option>
              {interests.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
          <Field
            label={copy.message}
            mark="required"
            className="lg:col-span-2"
          >
            {/* Long email links get cut off by some mail apps. */}
            <textarea
              name="message"
              rows={5}
              required
              maxLength={1500}
              defaultValue={enquiry?.message}
              className={cx(fieldClass, "min-h-32 resize-y")}
            />
          </Field>
          <button
            type="submit"
            className={buttonClass("h-12 px-7 text-base lg:justify-self-start")}
          >
            {copy.submit}
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </form>
      )}
    </div>
  );
}

function Review({
  enquiry,
  interest,
  onEdit,
}: {
  enquiry: Enquiry;
  interest: string;
  onEdit: () => void;
}) {
  const rows = [
    { label: copy.name, value: enquiry.name },
    { label: copy.email, value: enquiry.email },
    { label: copy.organization, value: enquiry.organization },
    { label: copy.interest, value: interest },
    { label: copy.message, value: enquiry.message },
  ].filter(({ value }) => value);

  const subject = copy.subject(interest, enquiry.name);
  const body = rows.map(({ label, value }) => `${label}: ${value}`).join("\r\n");

  return (
    <>
      <dl className="mt-7 divide-y divide-line border-y border-line">
        {rows.map(({ label, value }) => (
          <div key={label} className="grid gap-1 py-3.5 lg:grid-cols-3 lg:gap-4">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="wrap-anywhere whitespace-pre-wrap lg:col-span-2">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a
          href={`mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
          className={buttonClass("h-12 px-7 text-base")}
        >
          <Mail aria-hidden className="size-4" />
          {copy.openEmail}
        </a>
        <button
          type="button"
          onClick={onEdit}
          className="nav-underline inline-flex cursor-pointer items-center gap-2 py-2 font-semibold"
        >
          <Pencil aria-hidden className="size-4 text-accent" />
          {copy.edit}
        </button>
      </div>
    </>
  );
}

/** Wraps its control, so labels work without ids that could clash between pages. */
function Field({
  label,
  mark,
  className,
  children,
}: {
  label: string;
  mark?: "required" | "optional";
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cx("block text-sm font-medium", className)}>
      {label}{" "}
      {mark === "required" && (
        <span aria-hidden className="text-accent">
          *
        </span>
      )}
      {mark === "optional" && (
        <span className="font-normal text-muted">{copy.optional}</span>
      )}
      {children}
    </label>
  );
}

function findLabel(interests: readonly InterestGroup[], value: string) {
  return interests
    .flatMap(({ options }) => options)
    .find((option) => option.value === value)?.label;
}
