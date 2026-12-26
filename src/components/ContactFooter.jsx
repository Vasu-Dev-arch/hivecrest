"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { brandAssets } from "@/data/brandAssets";
import { companyInfo } from "@/data/siteContent";
import { getPlatform, platforms } from "@/data/platforms";

const areaOptions = [
  "Fleet Management System",
  "Service Desk",
  "Hospital Information Management System (HIMS)",
  "GJ Global Collaboration Suite",
  "General Enquiry",
];

const footerNavLinks = [
  { label: "Solutions", href: "/#works" },
  { label: "Partners", href: "/collaboration" },
  { label: "Vision & Mission", href: "/#about" },
  { label: "Founder's Desk", href: "/#founder" },
  { label: "Contact", href: "/#contact" },
];

const initialFormState = {
  fullName: "",
  workEmail: "",
  organization: "",
  interest: "Fleet Management System",
  message: "",
};

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState(initialFormState);
  const [submittedData, setSubmittedData] = useState(null);

  const slug = searchParams.get("product");
  const preselected =
    slug === "collaboration"
      ? "GJ Global Collaboration Suite"
      : slug
      ? getPlatform(slug)?.name || null
      : null;

  useEffect(() => {
    if (preselected) {
      setFormData((prev) => ({ ...prev, interest: preselected }));
    }
  }, [preselected]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData({ ...formData });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData({
      ...initialFormState,
      interest: preselected || initialFormState.interest,
    });
  };

  const buildMailtoHref = (data) => {
    const subject = `Enquiry: ${data.interest} — ${data.fullName}`;
    const lines = [
      `Name: ${data.fullName}`,
      `Email: ${data.workEmail}`,
      data.organization ? `Organization: ${data.organization}` : null,
      `Area of Interest: ${data.interest}`,
      "",
      data.message,
    ].filter((line) => line !== null);

    return `mailto:${companyInfo.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div className="rounded-[12px] border border-line bg-canvas p-6 sm:p-8">
      {!submittedData ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">
              Send an Enquiry
            </h3>
            <p className="mt-1 text-sm text-body">
              Prepare a structured email enquiry for our team.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="fullName"
                className="block font-mono text-[11px] uppercase tracking-wider text-body mb-1.5"
              >
                Full Name <span className="text-gold-text">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full rounded-md border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-body/60 focus:border-ink focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="workEmail"
                className="block font-mono text-[11px] uppercase tracking-wider text-body mb-1.5"
              >
                Work Email <span className="text-gold-text">*</span>
              </label>
              <input
                id="workEmail"
                name="workEmail"
                type="email"
                required
                value={formData.workEmail}
                onChange={handleChange}
                placeholder="name@company.com"
                className="w-full rounded-md border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-body/60 focus:border-ink focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="organization"
                className="block font-mono text-[11px] uppercase tracking-wider text-body mb-1.5"
              >
                Organization{" "}
                <span className="text-body/70 font-normal">(Optional)</span>
              </label>
              <input
                id="organization"
                name="organization"
                type="text"
                value={formData.organization}
                onChange={handleChange}
                placeholder="Company or institution name"
                className="w-full rounded-md border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-body/60 focus:border-ink focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="interest"
                className="block font-mono text-[11px] uppercase tracking-wider text-body mb-1.5"
              >
                Platform / Interest
              </label>
              <select
                id="interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className="w-full rounded-md border border-line bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none transition-colors"
              >
                {areaOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-mono text-[11px] uppercase tracking-wider text-body mb-1.5"
            >
              Message <span className="text-gold-text">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your operational requirements or questions..."
              className="w-full rounded-md border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-body/60 focus:border-ink focus:outline-none transition-colors resize-y"
            />
          </div>

          <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-body">
              No data is stored here &mdash; opens directly in your email
              client.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-obsidian hover:bg-raised px-6 py-3 text-sm font-medium text-white transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Review Enquiry</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-5">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-md bg-stone border border-line text-gold-text flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">
                Enquiry Ready to Send
              </h3>
              <p className="mt-1 text-sm text-body leading-relaxed">
                Review your summary below and open your email client to send it
                to {companyInfo.contact.email}.
              </p>
            </div>
          </div>

          <dl className="rounded-md border border-line bg-stone p-5 space-y-3 text-sm">
            <div className="grid sm:grid-cols-3 gap-1">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-body">
                Full Name
              </dt>
              <dd className="sm:col-span-2 font-medium text-ink">
                {submittedData.fullName}
              </dd>
            </div>
            <div className="grid sm:grid-cols-3 gap-1">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-body">
                Work Email
              </dt>
              <dd className="sm:col-span-2 text-ink">
                {submittedData.workEmail}
              </dd>
            </div>
            {submittedData.organization && (
              <div className="grid sm:grid-cols-3 gap-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-body">
                  Organization
                </dt>
                <dd className="sm:col-span-2 text-ink">
                  {submittedData.organization}
                </dd>
              </div>
            )}
            <div className="grid sm:grid-cols-3 gap-1">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-body">
                Interest
              </dt>
              <dd className="sm:col-span-2 font-medium text-gold-text">
                {submittedData.interest}
              </dd>
            </div>
            <div className="grid sm:grid-cols-3 gap-1 pt-2 border-t border-line">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-body">
                Message
              </dt>
              <dd className="sm:col-span-2 text-ink whitespace-pre-wrap leading-relaxed">
                {submittedData.message}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={buildMailtoHref(submittedData)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-obsidian hover:bg-raised px-5 py-3 text-sm font-medium text-white transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open Pre-Filled Email</span>
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-canvas hover:bg-stone px-5 py-3 text-sm font-medium text-ink transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Send Another Enquiry</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-10 -mt-6 rounded-t-[24px] bg-obsidian text-white/70">
      {/* 1. Dedicated Recognition Strip (only place DPIIT & iTNT appear site-wide) */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-[1216px] px-5 py-8 md:px-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-24 items-center justify-center rounded-md bg-white px-2.5 py-1.5 shrink-0">
                <Image
                  src={brandAssets.dpiit.src}
                  alt={brandAssets.dpiit.alt}
                  width={brandAssets.dpiit.width}
                  height={brandAssets.dpiit.height}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <span className="text-sm font-medium text-white">
                DPIIT &ndash; Recognised Startup
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-24 items-center justify-center rounded-md bg-white px-2.5 py-1.5 shrink-0">
                <Image
                  src={brandAssets.itnt.src}
                  alt={brandAssets.itnt.alt}
                  width={brandAssets.itnt.width}
                  height={brandAssets.itnt.height}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <span className="text-sm font-medium text-white">
                Incubated at iTNT Hub
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main 4-Column Footer Body */}
      <div className="mx-auto max-w-[1216px] px-5 py-14 md:px-8 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Image
              src={brandAssets.logo.src}
              alt={brandAssets.logo.alt}
              width={brandAssets.logo.width}
              height={brandAssets.logo.height}
              className="h-9 w-auto object-contain shrink-0"
            />
            <span className="font-display font-semibold text-[15px] tracking-tight text-white">
              {companyInfo.name}
            </span>
          </div>
          <p className="text-sm text-white/70 leading-relaxed max-w-xs">
            {companyInfo.tagline}
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-white">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerNavLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Flagship Platforms */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-white">
            In-House Products
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {platforms.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-white">
            Contact
          </h3>
          <div className="mt-4 space-y-2.5 text-sm text-white/70">
            <p className="leading-relaxed">{companyInfo.contact.address}</p>
            <p>
              <a
                href={`mailto:${companyInfo.contact.email}`}
                className="hover:text-white transition-colors break-all"
              >
                {companyInfo.contact.email}
              </a>
            </p>
            <div className="space-y-1">
              {companyInfo.contact.phones.map((phone) => (
                <p key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {phone}
                  </a>
                </p>
              ))}
            </div>
            <p className="font-mono text-[11px] text-white/60 pt-1">
              {companyInfo.contact.hours}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1216px] px-5 py-6 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/60">
          <p>&copy; 2026 {companyInfo.name}</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(companyInfo.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <>
      {/* Contact Band */}
      <section
        id="contact"
        className="scroll-mt-[72px] border-t border-line bg-stone pt-20 pb-24 lg:pt-28 lg:pb-32"
      >
        <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
              Get in Touch
            </h2>

            <dl className="mt-8 border-t border-line divide-y divide-line">
              {/* Address */}
              <div className="py-4 flex items-start gap-3.5">
                <MapPin
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold-text">
                    Registered Office
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink leading-relaxed">
                    {companyInfo.contact.address}
                  </dd>
                </div>
              </div>

              {/* Email */}
              <div className="py-4 flex items-start gap-3.5">
                <Mail
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold-text">
                    Email
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${companyInfo.contact.email}`}
                      className="text-sm font-medium text-ink hover:text-gold-text transition-colors break-all"
                    >
                      {companyInfo.contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas hover:bg-stone px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-body transition-colors cursor-pointer shrink-0"
                    >
                      {copiedEmail ? (
                        <span className="inline-flex items-center gap-1 text-gold-text">
                          <Check className="h-3 w-3" aria-hidden="true" />
                          Copied
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          Copy
                        </span>
                      )}
                    </button>
                  </dd>
                </div>
              </div>

              {/* Phone */}
              <div className="py-4 flex items-start gap-3.5">
                <Phone
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold-text">
                    Phone
                  </dt>
                  <dd className="mt-1 flex flex-col gap-1">
                    {companyInfo.contact.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="text-sm font-medium text-ink hover:text-gold-text transition-colors"
                      >
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>
              </div>

              {/* Business Hours */}
              <div className="py-4 flex items-start gap-3.5">
                <Clock
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold-text">
                    Business Hours
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {companyInfo.contact.hours}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Column: Suspense-wrapped URL-aware Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="min-h-[420px] rounded-[12px] border border-line bg-canvas p-8" />
              }
            >
              <ContactFormInner />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Solid Obsidian Overlapping Footer */}
      <SiteFooter />
    </>
  );
}
