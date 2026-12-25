"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Layers,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { companyInfo, inHouseProducts } from "@/data/siteContent";

const areaOptions = [
  "Fleet Management System",
  "Service Desk",
  "Hospital Information Management System (HIMS)",
  "GJ Global Collaboration Suite",
  "General Enquiry",
];

const footerNavLinks = [
  { label: "About", href: "#about" },
  { label: "Vision & Mission", href: "#vision" },
  { label: "In-House Platforms", href: "#works" },
  { label: "GJ Global Suite", href: "#collaboration" },
  { label: "Founder", href: "#founder" },
];

const initialFormState = {
  fullName: "",
  workEmail: "",
  organization: "",
  interest: "Fleet Management System",
  message: "",
};

export default function ContactFooter() {
  const [formData, setFormData] = useState(initialFormState);
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [footerLogoFailed, setFooterLogoFailed] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(companyInfo.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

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
    setFormData(initialFormState);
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
    <>
      {/* Part A: Contact & Enquiry Band */}
      <section
        id="contact"
        className="scroll-mt-16 bg-slate-50 border-t border-slate-200 py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
                GET IN TOUCH
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Partner With Hivecrest
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                Reach out to schedule a platform walkthrough, discuss enterprise
                requirements, or explore development collaboration opportunities.
              </p>

              <div className="mt-8 space-y-4">
                {/* Registered Office */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Registered Office
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-900 leading-relaxed">
                      {companyInfo.contact.address}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={`mailto:${companyInfo.contact.email}`}
                        className="text-sm font-medium text-slate-900 hover:text-amber-700 transition-colors break-all"
                      >
                        {companyInfo.contact.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0"
                      >
                        {copiedEmail ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-amber-700"
                              aria-hidden="true"
                            />
                            <span className="text-amber-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone
                    </h3>
                    <div className="mt-1 flex flex-col gap-1">
                      {companyInfo.contact.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="text-sm font-medium text-slate-900 hover:text-amber-700 transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Business Hours
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {companyInfo.contact.hours}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Enquiry Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, delay: 0.06, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
                <AnimatePresence mode="wait">
                  {!submittedData ? (
                    <motion.form
                      key="enquiry-form"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">
                          Send an Enquiry
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          Share your details below to prepare a structured email
                          enquiry for our team.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                          >
                            Full Name <span className="text-amber-700">*</span>
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="workEmail"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                          >
                            Work Email <span className="text-amber-700">*</span>
                          </label>
                          <input
                            id="workEmail"
                            name="workEmail"
                            type="email"
                            required
                            value={formData.workEmail}
                            onChange={handleChange}
                            placeholder="name@company.com"
                            className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="organization"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                          >
                            Organization / Company{" "}
                            <span className="text-slate-400 font-normal">
                              (Optional)
                            </span>
                          </label>
                          <input
                            id="organization"
                            name="organization"
                            type="text"
                            value={formData.organization}
                            onChange={handleChange}
                            placeholder="Company or institution name"
                            className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="interest"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                          >
                            Platform / Area of Interest
                          </label>
                          <select
                            id="interest"
                            name="interest"
                            value={formData.interest}
                            onChange={handleChange}
                            className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600"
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
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          Message <span className="text-amber-700">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          required
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your operational requirements or questions..."
                          className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600 resize-y"
                        />
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <p className="text-xs text-slate-500">
                          No data is stored on this page — your enquiry opens in
                          your email client for sending.
                        </p>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer shrink-0"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          Review Enquiry
                        </button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="enquiry-confirmation"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="space-y-5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
                          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">
                            Enquiry Ready to Send
                          </h3>
                          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                            Review your details below and click{" "}
                            <span className="font-semibold text-slate-900">
                              Open Pre-Filled Email
                            </span>{" "}
                            to send it directly to{" "}
                            {companyInfo.contact.email}.
                          </p>
                        </div>
                      </div>

                      <dl className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-sm">
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-medium text-slate-500">
                            Full Name
                          </dt>
                          <dd className="sm:col-span-2 font-semibold text-slate-900">
                            {submittedData.fullName}
                          </dd>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-medium text-slate-500">
                            Work Email
                          </dt>
                          <dd className="sm:col-span-2 text-slate-900">
                            {submittedData.workEmail}
                          </dd>
                        </div>
                        {submittedData.organization && (
                          <div className="grid sm:grid-cols-3 gap-1">
                            <dt className="font-medium text-slate-500">
                              Organization
                            </dt>
                            <dd className="sm:col-span-2 text-slate-900">
                              {submittedData.organization}
                            </dd>
                          </div>
                        )}
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-medium text-slate-500">
                            Area of Interest
                          </dt>
                          <dd className="sm:col-span-2 font-medium text-amber-700">
                            {submittedData.interest}
                          </dd>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-1 pt-2 border-t border-slate-200">
                          <dt className="font-medium text-slate-500">Message</dt>
                          <dd className="sm:col-span-2 text-slate-700 whitespace-pre-wrap leading-relaxed">
                            {submittedData.message}
                          </dd>
                        </div>
                      </dl>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={buildMailtoHref(submittedData)}
                          className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Open Pre-Filled Email
                        </a>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          Send Another Enquiry
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Part B: Enterprise Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 py-14">
            {/* Brand */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                {!footerLogoFailed ? (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white p-1">
                    <img
                      src={companyInfo.assets.logo}
                      alt={`${companyInfo.name} logo`}
                      onError={() => setFooterLogoFailed(true)}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-slate-800 border border-slate-700 text-amber-500">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                )}
                <div className="leading-tight">
                  <span className="block text-sm font-bold text-white">
                    {companyInfo.shortName}
                  </span>
                  <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                    {companyInfo.entitySuffix}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
                {companyInfo.tagline}
              </p>
              <p className="text-xs font-medium text-slate-400">
                DPIIT – Recognised Startup &nbsp;&middot;&nbsp; Incubated at iTNT Hub
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerNavLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* In-House Platforms */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                In-House Platforms
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {inHouseProducts.map((product) => (
                  <li key={product.id}>
                    <a
                      href="#works"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {product.id === "hims"
                        ? "Hospital Information Management (HIMS)"
                        : product.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                Contact
              </h3>
              <div className="mt-4 space-y-2.5 text-sm text-slate-300">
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
                <p className="text-xs text-slate-400 pt-1">
                  {companyInfo.contact.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
            <p>&copy; 2026 {companyInfo.name}. All rights reserved.</p>
            <p>Kumarapalayam, Namakkal, Tamil Nadu</p>
          </div>
        </div>
      </footer>
    </>
  );
}
