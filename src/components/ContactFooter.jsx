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
import {
  MaskHeading,
  RevealItem,
  SectionBridge,
  StaggerChild,
  StaggerGroup,
  VIEWPORT,
} from "@/components/MotionPrimitives";

const areaOptions = [
  "Fleet Management System",
  "Service Desk",
  "Hospital Information Management System (HIMS)",
  "GJ Global Collaboration Suite",
  "General Enquiry",
];

const footerNavLinks = [
  { label: "Platforms", href: "#works" },
  { label: "Collaboration", href: "#collaboration" },
  { label: "Vision & Mission", href: "#about" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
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
      {/* Contact Band */}
      <section
        id="contact"
        className="scroll-mt-[72px] relative bg-[#FDFCFA] py-20 lg:py-24 overflow-x-clip"
      >
        <SectionBridge />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Hairline Contact Details */}
            <div className="lg:col-span-5">
              <RevealItem>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8761A]">
                  05 / Get in Touch
                </p>
              </RevealItem>
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                }
                className="mt-3 h-[2px] w-16 origin-left bg-gradient-to-r from-[#E2B959] via-[#A8761A] to-[#12110F]"
              />
              <MaskHeading delay={0.05} className="mt-4">
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#141210] leading-[1.06]">
                  Let&apos;s build something remarkable.
                </h2>
              </MaskHeading>
              <RevealItem delay={0.08}>
                <p className="mt-4 text-base text-[#57524A] leading-relaxed max-w-md">
                  Reach out to schedule a platform walkthrough, discuss enterprise
                  requirements, or explore development collaboration.
                </p>
              </RevealItem>

              <StaggerGroup
                as="dl"
                stagger={0.06}
                delayChildren={0.1}
                className="mt-8 divide-y divide-[#E5DFD3] border-y border-[#E5DFD3]"
              >
                {/* Address */}
                <StaggerChild y={14} className="py-4 flex items-start gap-3.5">
                  <MapPin
                    className="h-4 w-4 text-[#A8761A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8761A]">
                      Registered Office
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#141210] leading-relaxed">
                      {companyInfo.contact.address}
                    </dd>
                  </div>
                </StaggerChild>

                {/* Email */}
                <StaggerChild y={14} className="py-4 flex items-start gap-3.5">
                  <Mail
                    className="h-4 w-4 text-[#A8761A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8761A]">
                      Email
                    </dt>
                    <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={`mailto:${companyInfo.contact.email}`}
                        className="text-sm font-medium text-[#141210] hover:text-[#A8761A] transition-colors break-all"
                      >
                        {companyInfo.contact.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DFD3] bg-[#F6F3EC] hover:bg-[#EAE4D8] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#4A463F] transition-colors cursor-pointer shrink-0"
                      >
                        <AnimatePresence mode="wait">
                          {copiedEmail ? (
                            <motion.span
                              key="copied"
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              className="inline-flex items-center gap-1 text-[#A8761A]"
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                              Copied
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              Copy
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </dd>
                  </div>
                </StaggerChild>

                {/* Phone */}
                <StaggerChild y={14} className="py-4 flex items-start gap-3.5">
                  <Phone
                    className="h-4 w-4 text-[#A8761A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8761A]">
                      Phone
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1">
                      {companyInfo.contact.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="text-sm font-medium text-[#141210] hover:text-[#A8761A] transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </dd>
                  </div>
                </StaggerChild>

                {/* Business Hours */}
                <StaggerChild y={14} className="py-4 flex items-start gap-3.5">
                  <Clock
                    className="h-4 w-4 text-[#A8761A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8761A]">
                      Business Hours
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#141210]">
                      {companyInfo.contact.hours}
                    </dd>
                  </div>
                </StaggerChild>
              </StaggerGroup>
            </div>

            {/* Right Column: Bordered Enquiry Form */}
            <RevealItem delay={0.12} className="lg:col-span-7">
              <div className="bg-[#F6F3EC] border border-[#E5DFD3] rounded-2xl p-6 sm:p-10">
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
                          : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
                      }
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#141210]">
                          Send an Enquiry
                        </h3>
                        <p className="mt-1 text-sm text-[#57524A]">
                          Prepare a structured email enquiry for our team.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block font-mono text-[11px] uppercase tracking-wider text-[#57524A] mb-1.5"
                          >
                            Full Name <span className="text-[#A8761A]">*</span>
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className="w-full bg-[#FDFCFA] border border-[#E5DFD3] rounded-lg px-4 py-3 text-sm text-[#141210] placeholder:text-stone-400 focus:border-[#A8761A] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="workEmail"
                            className="block font-mono text-[11px] uppercase tracking-wider text-[#57524A] mb-1.5"
                          >
                            Work Email <span className="text-[#A8761A]">*</span>
                          </label>
                          <input
                            id="workEmail"
                            name="workEmail"
                            type="email"
                            required
                            value={formData.workEmail}
                            onChange={handleChange}
                            placeholder="name@company.com"
                            className="w-full bg-[#FDFCFA] border border-[#E5DFD3] rounded-lg px-4 py-3 text-sm text-[#141210] placeholder:text-stone-400 focus:border-[#A8761A] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="organization"
                            className="block font-mono text-[11px] uppercase tracking-wider text-[#57524A] mb-1.5"
                          >
                            Organization{" "}
                            <span className="text-[#7A746A] font-normal">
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
                            className="w-full bg-[#FDFCFA] border border-[#E5DFD3] rounded-lg px-4 py-3 text-sm text-[#141210] placeholder:text-stone-400 focus:border-[#A8761A] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="interest"
                            className="block font-mono text-[11px] uppercase tracking-wider text-[#57524A] mb-1.5"
                          >
                            Platform / Interest
                          </label>
                          <select
                            id="interest"
                            name="interest"
                            value={formData.interest}
                            onChange={handleChange}
                            className="w-full bg-[#FDFCFA] border border-[#E5DFD3] rounded-lg px-4 py-3 text-sm text-[#141210] focus:border-[#A8761A] focus:outline-none transition-colors"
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
                          className="block font-mono text-[11px] uppercase tracking-wider text-[#57524A] mb-1.5"
                        >
                          Message <span className="text-[#A8761A]">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          required
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your operational requirements or questions..."
                          className="w-full bg-[#FDFCFA] border border-[#E5DFD3] rounded-lg px-4 py-3 text-sm text-[#141210] placeholder:text-stone-400 focus:border-[#A8761A] focus:outline-none transition-colors resize-y"
                        />
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <p className="text-xs text-[#6B655B]">
                          No data is stored here &mdash; opens directly in your
                          email client.
                        </p>
                        <button
                          type="submit"
                          className="bg-[#12110F] hover:bg-[#221F1A] text-white h-12 px-6 rounded-md text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F3EC]"
                        >
                          <Send
                            className="h-4 w-4 text-[#E2B959]"
                            aria-hidden="true"
                          />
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
                          : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
                      }
                      className="space-y-5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-lg bg-[#FBF6EA] border border-[#D4A642]/30 text-[#A8761A] flex items-center justify-center shrink-0">
                          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-[#141210]">
                            Enquiry Ready to Send
                          </h3>
                          <p className="mt-1 text-sm text-[#57524A] leading-relaxed">
                            Review your summary below and open your email client
                            to send it to {companyInfo.contact.email}.
                          </p>
                        </div>
                      </div>

                      <dl className="bg-[#FDFCFA] border border-[#E5DFD3] rounded-xl p-5 space-y-3 text-sm">
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B655B]">
                            Full Name
                          </dt>
                          <dd className="sm:col-span-2 font-semibold text-[#141210]">
                            {submittedData.fullName}
                          </dd>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B655B]">
                            Work Email
                          </dt>
                          <dd className="sm:col-span-2 text-[#141210]">
                            {submittedData.workEmail}
                          </dd>
                        </div>
                        {submittedData.organization && (
                          <div className="grid sm:grid-cols-3 gap-1">
                            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B655B]">
                              Organization
                            </dt>
                            <dd className="sm:col-span-2 text-[#141210]">
                              {submittedData.organization}
                            </dd>
                          </div>
                        )}
                        <div className="grid sm:grid-cols-3 gap-1">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B655B]">
                            Interest
                          </dt>
                          <dd className="sm:col-span-2 font-medium text-[#A8761A]">
                            {submittedData.interest}
                          </dd>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-1 pt-2 border-t border-[#E5DFD3]">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B655B]">
                            Message
                          </dt>
                          <dd className="sm:col-span-2 text-[#4A463F] whitespace-pre-wrap leading-relaxed">
                            {submittedData.message}
                          </dd>
                        </div>
                      </dl>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={buildMailtoHref(submittedData)}
                          className="inline-flex items-center justify-center gap-2 bg-[#12110F] hover:bg-[#221F1A] text-white h-11 px-5 rounded-md text-sm font-medium transition-colors"
                        >
                          <Mail
                            className="h-4 w-4 text-[#E2B959]"
                            aria-hidden="true"
                          />
                          <span>Open Pre-Filled Email</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center justify-center gap-2 bg-[#FDFCFA] hover:bg-[#EAE4D8] text-[#4A463F] border border-[#E5DFD3] h-11 px-5 rounded-md text-sm font-medium transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          <span>Send Another Enquiry</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </RevealItem>
          </div>
        </div>
      </section>

      {/* Warm Obsidian 4-Column Footer */}
      <footer className="bg-[#12110F] text-stone-400 border-t border-[#D4A642]/20">
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0.4 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={VIEWPORT}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
          }
          className="h-[2px] w-full origin-center bg-gradient-to-r from-[#12110F] via-[#D4A642]/60 to-[#12110F]"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8">
            {/* Brand */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                {!footerLogoFailed ? (
                  <img
                    src={companyInfo.assets.logo}
                    alt={`${companyInfo.name} logo`}
                    onError={() => setFooterLogoFailed(true)}
                    className="h-8 w-8 object-contain shrink-0"
                  />
                ) : (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#1A1815] border border-white/10 text-[#E2B959]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </div>
                )}
                <span className="font-display font-bold text-[15px] tracking-tight text-white">
                  {companyInfo.shortName}
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-stone-500 border-l border-white/10 pl-2.5 uppercase">
                  PVT. LTD.
                </span>
              </div>

              <p className="text-sm text-stone-300 leading-relaxed max-w-xs">
                {companyInfo.tagline}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-400">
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
                    className="inline-flex items-center gap-1.5 text-stone-400 hover:text-[#E2B959] transition-colors"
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
                <p className="font-mono text-[11px] text-stone-400 pt-1">
                  {companyInfo.contact.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-[11px] text-stone-400">
            <p>&copy; 2026 {companyInfo.name}. All rights reserved.</p>
            <p>Kumarapalayam, Namakkal, Tamil Nadu</p>
          </div>
        </div>
      </footer>
    </>
  );
}
