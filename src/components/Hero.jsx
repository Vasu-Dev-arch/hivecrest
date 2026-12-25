"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  BarChart3,
  ClipboardList,
  FileCheck2,
  FileText,
  FlaskConical,
  Pill,
  Receipt,
  Repeat,
  Route,
  Stethoscope,
  Truck,
  UserCheck,
  UserPlus,
  Users,
  Wrench,
} from "lucide-react";
import { companyInfo, inHouseProducts } from "@/data/siteContent";

const stageTabs = [
  {
    id: "fleet-management",
    code: "01",
    label: "Fleet Management",
    countLabel: "7 Modules",
  },
  {
    id: "service-desk",
    code: "02",
    label: "Service Desk AI",
    countLabel: "7 Modules",
  },
  {
    id: "hims",
    code: "03",
    label: "HIMS Healthcare",
    countLabel: "10 Modules",
  },
];

function FleetSchematic() {
  return (
    <div className="space-y-3">
      {/* Row 1: Fleet & Vehicle */}
      <div className="rounded-lg border border-white/10 bg-[#16171A] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-md border border-amber-400/25 bg-amber-500/10 text-amber-300 flex items-center justify-center shrink-0">
            <Truck className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">
              Fleet &amp; Vehicle Management
            </p>
            <p className="font-mono text-[11px] text-stone-400 mt-0.5">
              Registration &middot; Availability &middot; Allocation
            </p>
          </div>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded border border-white/10 bg-[#111214] text-stone-300">
          Centralized
        </span>
      </div>

      {/* Row 2: Trip & Driver Crew */}
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-lg border border-white/10 bg-[#16171A] p-4">
          <div className="flex items-center gap-2.5 text-stone-200">
            <Route className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium">Trip &amp; Transportation</span>
          </div>
          <p className="font-mono text-[11px] text-stone-400 mt-2">
            Contract &amp; Spot Bookings &middot; POD
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#16171A] p-4">
          <div className="flex items-center gap-2.5 text-stone-200">
            <Users className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium">Driver &amp; Crew</span>
          </div>
          <p className="font-mono text-[11px] text-stone-400 mt-2">
            Scheduling &middot; Advances &middot; Settlements
          </p>
        </div>
      </div>

      {/* Row 3: OCR Document Compliance Check Strip */}
      <div className="rounded-lg border border-amber-400/20 bg-amber-500/[0.06] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileCheck2
              className="h-4 w-4 text-amber-300 shrink-0"
              aria-hidden="true"
            />
            <span className="text-sm font-medium text-white">
              OCR Document Compliance
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
            {["RC", "Insurance", "PUC", "Permits"].map((doc) => (
              <span
                key={doc}
                className="px-2 py-0.5 rounded bg-[#111214] border border-amber-400/25 text-amber-200"
              >
                {doc}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Strip: Maintenance & Analytics */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg border border-white/10 bg-[#16171A]/70 font-mono text-[11px] text-stone-400">
        <span className="inline-flex items-center gap-2">
          <Wrench className="h-3.5 w-3.5 text-stone-300" aria-hidden="true" />
          Maintenance &amp; Work Orders
        </span>
        <span className="inline-flex items-center gap-2">
          <BarChart3 className="h-3.5 w-3.5 text-stone-300" aria-hidden="true" />
          Financials &amp; Fleet Analytics
        </span>
      </div>
    </div>
  );
}

function ServiceDeskSchematic() {
  return (
    <div className="space-y-3">
      {/* Row 1: MOM AI Transcription */}
      <div className="rounded-lg border border-white/10 bg-[#16171A] p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AudioLines
              className="h-4 w-4 text-amber-300 shrink-0"
              aria-hidden="true"
            />
            <span className="text-sm font-medium text-white">
              MOM AI Transcription
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-white/10 bg-[#111214] text-stone-300">
            Searchable Text
          </span>
        </div>
        <div className="mt-3 space-y-2" aria-hidden="true">
          <div className="h-1.5 w-11/12 rounded-full bg-white/15" />
          <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
          <div className="h-1.5 w-3/5 rounded-full bg-amber-400/35" />
        </div>
      </div>

      {/* Row 2: Tone Analysis & Call Classification */}
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-lg border border-amber-400/20 bg-amber-500/[0.06] p-4">
          <p className="text-sm font-medium text-white">Tone Analysis</p>
          <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
            <span className="px-2.5 py-1 rounded bg-[#111214] border border-white/15 text-stone-200">
              Calm
            </span>
            <span className="px-2.5 py-1 rounded bg-[#111214] border border-amber-400/30 text-amber-200">
              Neutral
            </span>
            <span className="px-2.5 py-1 rounded bg-[#111214] border border-white/15 text-stone-300">
              Harsh
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-[#16171A] p-4">
          <div className="flex items-center gap-2 text-stone-200">
            <FileText className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium">Call Classification</span>
          </div>
          <p className="font-mono text-[11px] text-stone-400 mt-3 leading-relaxed">
            Technical &middot; Non-Technical &middot; Feedback
          </p>
        </div>
      </div>

      {/* Row 3: ICRE Insights & Repeated Call Prevention */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#16171A] p-4">
        <div className="flex items-center gap-2.5">
          <UserCheck
            className="h-4 w-4 text-amber-300 shrink-0"
            aria-hidden="true"
          />
          <span className="text-sm font-medium text-white">
            ICRE Performance Insights
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-stone-300">
          <Repeat className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          Repeated Call Prevention
        </span>
      </div>
    </div>
  );
}

function HimsSchematic() {
  const steps = [
    { label: "Patient Registration", icon: UserPlus },
    { label: "OP / IP Care", icon: Stethoscope },
    { label: "EMR Records", icon: ClipboardList },
    { label: "Pharmacy & Lab", icon: FlaskConical },
    { label: "Billing & Analytics", icon: Receipt },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-stretch">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isHighlighted = index === 2;
          return (
            <div key={step.label} className="relative flex items-center">
              <div
                className={`w-full h-full rounded-lg border p-3.5 flex flex-col justify-between gap-3 ${
                  isHighlighted
                    ? "border-amber-400/35 bg-amber-500/[0.08]"
                    : "border-white/10 bg-[#16171A]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isHighlighted ? "text-amber-300" : "text-stone-300"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] text-stone-400">
                    0{index + 1}
                  </span>
                </div>
                <p className="text-xs font-medium text-white leading-snug">
                  {step.label}
                </p>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight
                  className="hidden sm:block absolute -right-2.5 z-10 h-3 w-3 text-amber-400/70 bg-[#111214] rounded-full"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Connected Hospital Footer Strip */}
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-lg border border-white/10 bg-[#16171A]/75 px-4 py-3 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-stone-300">
            <Pill className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            Pharmacy Stock &amp; Dispensing
          </span>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#16171A]/75 px-4 py-3 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-stone-300">
            <BarChart3 className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            Integrated Hospital Operations
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [activeId, setActiveId] = useState(inHouseProducts[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeProduct =
    inHouseProducts.find((item) => item.id === activeId) || inHouseProducts[0];

  const firstSentenceAbout =
    companyInfo.about.match(/^[^.!?]+[.!?]/)?.[0]?.trim() || companyInfo.about;

  const headlineLead = "Turning your problems into ";
  const headlineAccent = "remarkable solutions.";

  const handleInspectFullSpec = () => {
    window.dispatchEvent(
      new CustomEvent("hivecrest:select-platform", {
        detail: { id: activeProduct.id },
      })
    );
    document
      .getElementById("works")
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <section className="bg-[#F9F8F5] pt-12 sm:pt-16 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tier 1: Wide Editorial Top Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
          className="grid lg:grid-cols-12 gap-8 items-end pb-10 border-b border-stone-200"
        >
          {/* Left: Metadata & Editorial Display H1 */}
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-800 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>HIVECREST TECHNOLOGIES</span>
              <span aria-hidden="true" className="text-stone-400">
                &middot;
              </span>
              <span>DPIIT RECOGNISED</span>
              <span aria-hidden="true" className="text-stone-400">
                &middot;
              </span>
              <span>INCUBATED AT iTNT HUB</span>
            </p>

            <h1 className="mt-4 text-4xl sm:text-6xl lg:text-[4.15rem] font-semibold tracking-[-0.03em] leading-[1.03] text-[#111214]">
              {headlineLead}
              <span className="font-serif italic font-normal text-amber-800">
                {headlineAccent}
              </span>
            </h1>
          </div>

          {/* Right: 1-Sentence Positioning & CTA Pair */}
          <div className="lg:col-span-4 lg:pb-1.5 flex flex-col justify-end gap-5">
            <p className="text-[15px] leading-relaxed text-stone-600">
              {firstSentenceAbout}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#works"
                className="bg-[#111214] hover:bg-stone-800 text-[#F9F8F5] h-10 px-5 rounded-md text-sm font-medium inline-flex items-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
              >
                <span>Explore Platforms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="border border-stone-300 bg-white hover:bg-stone-100 text-[#111214] h-10 px-5 rounded-md text-sm font-medium inline-flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
              >
                Partner With Us
              </a>
            </div>
          </div>
        </motion.div>

        {/* Tier 2: Wide Framed Interactive Product Stage */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
          }
          className="mt-10 bg-[#111214] text-stone-100 rounded-xl border border-stone-800 overflow-hidden shadow-[0_20px_50px_rgba(17,18,20,0.12)]"
        >
          {/* Stage Top Bar */}
          <div className="px-4 sm:px-6 py-3 border-b border-white/10 bg-[#16171A] flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Preview flagship platform architecture"
              className="flex flex-wrap items-center gap-2"
            >
              {stageTabs.map((tab) => {
                const isActive = tab.id === activeProduct.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 ${
                      isActive
                        ? "bg-amber-500/15 text-amber-300 border border-amber-400/30"
                        : "text-stone-400 hover:text-stone-200 border border-transparent"
                    }`}
                  >
                    <span className="font-mono text-[11px]">{tab.code}</span>
                    <span aria-hidden="true" className="text-stone-500">
                      /
                    </span>
                    <span>{tab.label}</span>
                    <span className="hidden sm:inline font-mono text-[10px] opacity-75">
                      ({tab.countLabel})
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleInspectFullSpec}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-300 hover:text-amber-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded-sm"
            >
              <span>Inspect Full Spec</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Stage Interactive Canvas */}
          <div className="p-6 sm:p-8 lg:p-10 min-h-[300px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.22, ease: "easeOut" }
                }
                className="w-full grid lg:grid-cols-12 gap-8 items-center"
              >
                {/* Left: Selected Platform Intro */}
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.14em] text-stone-400">
                    {activeProduct.moduleCount} Core Modules
                  </span>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
                    {activeProduct.name}
                  </h2>
                  <p className="font-serif italic text-xl text-amber-300/90 mt-2 leading-snug">
                    {activeProduct.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-stone-400 max-w-md">
                    {activeProduct.heroDescription}
                  </p>
                </div>

                {/* Right: Pure Tailwind Architectural Schematic */}
                <div className="lg:col-span-7">
                  {activeProduct.id === "fleet-management" && (
                    <FleetSchematic />
                  )}
                  {activeProduct.id === "service-desk" && (
                    <ServiceDeskSchematic />
                  )}
                  {activeProduct.id === "hims" && <HimsSchematic />}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
