"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Layers,
  Lock,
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
  { label: "Vision", href: "#about" },
  { label: "Platforms", href: "#works" },
  { label: "GJ Global", href: "#collaboration" },
  { label: "Founder", href: "#founder" },
];

const employeeLoginUrl =
  "https://elamanitech-management-system.intern2-b0a.workers.dev/";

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
  const prefersReducedMotion = useReducedMotion();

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
        className="scroll-mt-16 bg-[#F9F8F5] py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Unified Hairline Contact Directory */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.3, ease: "easeOut" }
              }
              className="lg:col-span-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-800">
                Get in Touch
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#111214]">
                Start a{" "}
                <span className="font-serif italic font-normal">
                  conversation.
                </span>
              </h2>
              <p className="mt-3 text-[15px] text-stone-600 leading-relaxed max-w-md">
                Reach out to schedule a platform walkthrough, discuss enterprise
                requirements, or explore development collaboration.
              </p>

              <dl className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
                {/* Registered Office */}
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin
                    className="h-4 w-4 text-amber-800 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                      Registered Office
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#111214] leading-relaxed">
                      {companyInfo.contact.address}
                    </dd>
                  </div>
                </div>

                {/* Email */}
                <div className="py-4 flex items-start gap-3.5">
                  <Mail
                    className="h-4 w-4 text-amber-800 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                      Email
                    </dt>
                    <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={`mailto:${companyInfo.contact.email}`}
                        className="text-sm font-medium text-[#111214] hover:text-amber-800 transition-colors break-all"
                      >
                        {companyInfo.contact.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded border border-stone-300 bg-white hover:bg-stone-100 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-stone-700 transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
                      >
                        {copiedEmail ? (
                          <>
                            <Check
                              className="h-3 w-3 text-amber-800"
                              aria-hidden="true"
                            />
                            <span className="text-amber-800">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>
                </div>

                {/* Phone */}
                <div className="py-4 flex items-start gap-3.5">
                  <Phone
                    className="h-4 w-4 text-amber-800 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                      Phone
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1">
                      {companyInfo.contact.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="text-sm font-medium text-[#111214] hover:text-amber-800 transition-colors"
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
                    className="h-4 w-4 text-amber-800 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                      Business Hours
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#111214]">
                      {companyInfo.contact.hours}
                    </dd>
                  </div>
                </div>
              </dl>
            </motion.div>

            {/* Right Column: Crisp White Architectural Form Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.3, delay: 0.05, ease: "easeOut" }
              }
              className="lg:col-span-7"
            >
              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {!submittedData ? (
                    <motion.form
                      key="enquiry-form"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.2, ease: "easeOut" }
                      }
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div>
                        <h3 className="text-lg font-semibold text-[#111214]">
                          Send an Enquiry
                        </h3>
                        <p className="mt-1 text-sm text-stone-600">
                          Prepare a structured email enquiry for our team.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1.5"
                          >
                            Full Name <span className="text-amber-800">*</span>
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className="w-full bg-[#F9F8F5]/60 border border-stone-300 rounded-md px-3.5 py-2.5 text-sm text-[#111214] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-700"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="workEmail"
                            className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1.5"
                          >
                            Work Email <span className="text-amber-800">*</span>
                          </label>
                          <input
                            id="workEmail"
                            name="workEmail"
                            type="email"
                            required
                            value={formData.workEmail}
                            onChange={handleChange}
                            placeholder="name@company.com"
                            className="w-full bg-[#F9F8F5]/60 border border-stone-300 rounded-md px-3.5 py-2.5 text-sm text-[#111214] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-700"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="organization"
                            className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1.5"
                          >
                            Organization{" "}
                            <span className="text-stone-400 font-normal">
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
                            className="w-full bg-[#F9F8F5]/60 border border-stone-300 rounded-md px-3.5 py-2.5 text-sm text-[#111214] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-700"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="interest"
                            className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1.5"
                          >
                            Platform / Interest
                          </label>
                          <select
                            id="interest"
                            name="interest"
                            value={formData.interest}
                            onChange={handleChange}
                            className="w-full bg-[#F9F8F5]/60 border border-stone-300 rounded-md px-3.5 py-2.5 text-sm text-[#111214] focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-700"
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
                          className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1.5"
                        >
                          Message <span className="text-amber-800">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          required
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your operational requirements or questions..."
                          className="w-full bg-[#F9F8F5]/60 border border-stone-300 rounded-md px-3.5 py-2.5 text-sm text-[#111214] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-700 resize-y"
                        />
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <p className="text-xs text-stone-500">
                          No data is stored here — opens directly in your email
                          client.
                        </p>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 bg-[#111214] hover:bg-stone-800 text-[#F9F8F5] rounded-md px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Review Enquiry</span>
                        </button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="enquiry-confirmation"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.2, ease: "easeOut" }
                      }
                      className="space-y-5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-amber-50 border border-amber-200 text-amber-800">
                          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-[#111214]">
                            Enquiry Ready to Send
                          </h3>
                          <p className="mt-1 text-sm text-stone-600 leading-relaxed">
                            Review your summary below and open your email client
                            to send it to {companyInfo.contact.email}.
                          </p>
                        </div>
                      </div>

                      <dl className="bg-[#F9F8F5] border border-stone-200 rounded-lg p-5 space-y-3 text-sm">
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                            Full Name
                          </dt>
                          <dd className="sm:col-span-2 font-semibold text-[#111214]">
                            {submittedData.fullName}
                          </dd>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                            Work Email
                          </dt>
                          <dd className="sm:col-span-2 text-[#111214]">
                            {submittedData.workEmail}
                          </dd>
                        </div>
                        {submittedData.organization && (
                          <div className="grid sm:grid-cols-3 gap-1">
                            <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                              Organization
                            </dt>
                            <dd className="sm:col-span-2 text-[#111214]">
                              {submittedData.organization}
                            </dd>
                          </div>
                        )}
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                            Interest
                          </dt>
                          <dd className="sm:col-span-2 font-medium text-amber-800">
                            {submittedData.interest}
                          </dd>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-1 pt-2 border-t border-stone-200">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                            Message
                          </dt>
                          <dd className="sm:col-span-2 text-stone-700 whitespace-pre-wrap leading-relaxed">
                            {submittedData.message}
                          </dd>
                        </div>
                      </dl>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={buildMailtoHref(submittedData)}
                          className="inline-flex items-center justify-center gap-2 bg-[#111214] hover:bg-stone-800 text-[#F9F8F5] rounded-md px-5 py-2.5 text-sm font-medium transition-colors"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open Pre-Filled Email</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-100 text-stone-700 border border-stone-300 rounded-md px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          <span>Send Another Enquiry</span>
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

      {/* Part B: Architectural Footer */}
      <footer className="bg-[#111214] text-stone-400 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8">
            {/* Brand */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                {!footerLogoFailed ? (
                  <img
                    src={companyInfo.assets.logo}
                    alt={`${companyInfo.name} logo`}
                    onError={() => setFooterLogoFailed(true)}
                    className="h-8 w-8 object-contain shrink-0"
                  />
                ) : (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-stone-900 border border-stone-700 text-amber-400">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </div>
                )}
                <div className="flex items-center gap-2.5">
                  <span className="text-[15px] font-bold tracking-tight text-white">
                    Hivecrest
                  </span>
                  <span
                    className="h-3.5 w-px bg-stone-700"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-400">
                    Technologies
                  </span>
                </div>
              </div>

              <p className="text-sm text-stone-300 leading-relaxed max-w-xs">
                {companyInfo.tagline}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-500">
                DPIIT &ndash; Recognised Startup &middot; Incubated at iTNT Hub
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerNavLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-stone-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={employeeLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-stone-400 hover:text-amber-300 transition-colors"
                  >
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>Employee Login</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* In-House Platforms */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                In-House Platforms
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {inHouseProducts.map((product) => (
                  <li key={product.id}>
                    <a
                      href="#works"
                      className="text-stone-400 hover:text-white transition-colors"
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
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                Contact
              </h3>
              <div className="mt-4 space-y-2.5 text-sm text-stone-400">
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
                <p className="font-mono text-[11px] text-stone-500 pt-1">
                  {companyInfo.contact.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-[11px] text-stone-500">
            <p>&copy; 2026 {companyInfo.name}. All rights reserved.</p>
            <p>Kumarapalayam, Namakkal, Tamil Nadu</p>
          </div>
        </div>
      </footer>
    </>
  );
}
