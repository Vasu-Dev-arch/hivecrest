"use client";

import { ArrowRight, CircleCheck, Mail, Pencil } from "lucide-react";
import { useSearchParams } from "next/navigation";
import {
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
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

type Field = keyof Enquiry;
type Errors = Partial<Record<Field, string>>;

/**
 * `form`: filling in. `review`: checking it before opening the email app.
 * `sending`, `failed` and `sent` only occur with a delivery key.
 */
type Step = "form" | "review" | "sending" | "failed" | "sent";

const copy = ui.form;

/**
 * Set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local to have enquiries delivered by
 * Web3Forms. Without it the form hands the enquiry to the visitor's own email app.
 */
const DELIVERY_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const DELIVERY_URL = "https://api.web3forms.com/submit";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldClass =
  "mt-1.5 block w-full rounded-md border border-field bg-white px-3.5 py-3 text-base font-normal text-foreground transition-colors focus:border-foreground aria-invalid:border-danger";

/** The message for a field's current value, or nothing if it is fine. */
function validate(field: Field, value: string) {
  switch (field) {
    case "name":
      return value ? undefined : copy.errors.name;
    case "email":
      if (!value) return copy.errors.email;
      return EMAIL_PATTERN.test(value) ? undefined : copy.errors.emailFormat;
    case "message":
      return value ? undefined : copy.errors.message;
    default:
      return undefined;
  }
}

const REQUIRED: readonly Field[] = ["name", "email", "message"];

/**
 * Enquiry form. It never claims a delivery it cannot confirm: with a Web3Forms key it
 * sends and reports the real outcome; without one it prepares an email for the visitor
 * to send themselves.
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
  // `?interest=<slug>`; anything unknown, or `general`, falls back to a general enquiry.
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
  const [step, setStep] = useState<Step>("form");
  const [errors, setErrors] = useState<Errors>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  /** False until the visitor has submitted something, so page load never steals focus. */
  const hasSubmitted = useRef(false);
  const formId = useId();

  const showsForm = step === "form" || step === "sending" || step === "failed";
  const interestLabel =
    findLabel(interests, enquiry?.interest ?? "") ?? copy.general;

  // Announce each change of screen, since the button that caused it is gone.
  const screen = showsForm ? "form" : step;
  useEffect(() => {
    if (hasSubmitted.current) headingRef.current?.focus();
  }, [screen]);

  function checkField(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as Field;
    const error = validate(field, event.target.value.trim());
    setErrors((current) => ({ ...current, [field]: error }));
  }

  /** Once a field has an error, clear it as soon as the value is acceptable. */
  function recheckField(
    event: FormEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.currentTarget.name as Field;
    if (!errors[field]) return;
    const error = validate(field, event.currentTarget.value.trim());
    if (!error) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const next: Enquiry = {
      name: read("name"),
      email: read("email"),
      organization: read("organization"),
      interest: read("interest"),
      message: read("message"),
    };

    const found: Errors = {};
    for (const field of REQUIRED) found[field] = validate(field, next[field]);
    setErrors(found);
    const firstInvalid = REQUIRED.find((field) => found[field]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    hasSubmitted.current = true;
    setEnquiry(next);
    if (!DELIVERY_KEY) {
      setStep("review");
      return;
    }

    setStep("sending");
    const interest = findLabel(interests, next.interest) ?? copy.general;
    try {
      const response = await fetch(DELIVERY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: DELIVERY_KEY,
          subject: copy.subject(interest, next.name),
          from_name: next.name,
          name: next.name,
          email: next.email,
          organization: next.organization,
          interest,
          message: next.message,
          // Web3Forms discards submissions where this hidden field is filled in.
          botcheck: read("botcheck"),
        }),
      });
      const result: { success?: boolean } = await response.json();
      setStep(response.ok && result.success ? "sent" : "failed");
    } catch {
      setStep("failed");
    }
  }

  function startAgain() {
    setEnquiry(undefined);
    setErrors({});
    setStep("form");
  }

  const title = { form: copy.title, review: copy.reviewTitle, sent: copy.sentTitle }[
    screen
  ];
  const hint = {
    form: DELIVERY_KEY ? copy.hintDirect : copy.hint,
    review: copy.reviewHint(company.email),
    sent: copy.sentHint(company.email),
  }[screen];

  return (
    <div className="rounded-xl border border-line bg-white p-6 text-base shadow-[0_32px_64px_-48px_rgb(17_17_19/0.45)] lg:p-8">
      <div className="flex items-start gap-4">
        {step === "sent" && (
          <CircleCheck aria-hidden className="mt-1 size-7 shrink-0 text-accent" />
        )}
        <div>
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="type-h3 scroll-mt-[calc(var(--header-h)+3rem)] outline-none"
          >
            {title}
          </h3>
          <p className="mt-2 text-sm text-muted">{hint}</p>
        </div>
      </div>

      {step === "review" && enquiry && (
        <Review
          enquiry={enquiry}
          interest={interestLabel}
          onEdit={() => setStep("form")}
        />
      )}

      {step === "sent" && (
        <button
          type="button"
          onClick={startAgain}
          className="nav-underline mt-7 inline-flex cursor-pointer items-center gap-2 py-2 font-semibold"
        >
          <Pencil aria-hidden className="size-4 text-accent" />
          {copy.another}
        </button>
      )}

      {showsForm && (
        <form
          noValidate
          onSubmit={submit}
          aria-busy={step === "sending"}
          className="mt-7 grid gap-5 lg:grid-cols-2"
        >
          <Field
            label={copy.name}
            mark="required"
            error={errors.name}
            errorId={`${formId}-name`}
          >
            <input
              name="name"
              required
              maxLength={120}
              autoComplete="name"
              defaultValue={enquiry?.name}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? `${formId}-name` : undefined}
              onBlur={checkField}
              onInput={recheckField}
              className={fieldClass}
            />
          </Field>
          <Field
            label={copy.email}
            mark="required"
            error={errors.email}
            errorId={`${formId}-email`}
          >
            <input
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              defaultValue={enquiry?.email}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? `${formId}-email` : undefined}
              onBlur={checkField}
              onInput={recheckField}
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
            error={errors.message}
            errorId={`${formId}-message`}
            className="lg:col-span-2"
          >
            {/* Long email links get cut off by some mail apps. */}
            <textarea
              name="message"
              rows={5}
              required
              maxLength={1500}
              defaultValue={enquiry?.message}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? `${formId}-message` : undefined}
              onBlur={checkField}
              onInput={recheckField}
              className={cx(fieldClass, "min-h-32 resize-y")}
            />
          </Field>

          {/* Left empty by people; filled in by form-spamming scripts. */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="hidden"
          />

          {step === "failed" && enquiry && (
            <div
              role="alert"
              className="rounded-md border border-danger/40 bg-danger/5 p-4 text-[0.9375rem] lg:col-span-2"
            >
              <p>{copy.failed}</p>
              <a
                href={mailtoHref(enquiry, interestLabel)}
                className="nav-underline mt-2 inline-flex items-center gap-2 py-1 font-semibold"
              >
                <Mail aria-hidden className="size-4 text-accent" />
                {copy.openEmail}
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={step === "sending"}
            className={buttonClass(
              "group h-12 px-7 text-base disabled:cursor-progress disabled:opacity-70 lg:justify-self-start",
            )}
          >
            {step === "sending"
              ? copy.sending
              : step === "failed"
                ? copy.retry
                : DELIVERY_KEY
                  ? copy.send
                  : copy.submit}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-1"
            />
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
  return (
    <>
      <dl className="mt-7 divide-y divide-line border-y border-line">
        {enquiryRows(enquiry, interest).map(({ label, value }) => (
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
          href={mailtoHref(enquiry, interest)}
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

/** The filled-in fields, in form order. */
function enquiryRows(enquiry: Enquiry, interest: string) {
  return [
    { label: copy.name, value: enquiry.name },
    { label: copy.email, value: enquiry.email },
    { label: copy.organization, value: enquiry.organization },
    { label: copy.interest, value: interest },
    { label: copy.message, value: enquiry.message },
  ].filter(({ value }) => value);
}

/** A structured email to the company, ready in the visitor's own email app. */
function mailtoHref(enquiry: Enquiry, interest: string) {
  const subject = copy.subject(interest, enquiry.name);
  const body = enquiryRows(enquiry, interest)
    .map(({ label, value }) => `${label}: ${value}`)
    .join("\r\n");
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Wraps its control, so labels work without ids that could clash between pages. */
function Field({
  label,
  mark,
  error,
  errorId,
  className,
  children,
}: {
  label: string;
  mark?: "required" | "optional";
  error?: string;
  errorId?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium">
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
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function findLabel(interests: readonly InterestGroup[], value: string) {
  return interests
    .flatMap(({ options }) => options)
    .find((option) => option.value === value)?.label;
}
