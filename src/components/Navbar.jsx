"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers, Menu, X } from "lucide-react";
import { companyInfo } from "@/data/siteContent";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Vision & Mission", href: "#vision" },
  { label: "In-House Platforms", href: "#works" },
  { label: "GJ Global Suite", href: "#collaboration" },
  { label: "Founder", href: "#founder" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Brand */}
          <a
            href="#"
            className="flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-md"
          >
            {!logoFailed ? (
              <img
                src={companyInfo.assets.logo}
                alt={`${companyInfo.name} logo`}
                onError={() => setLogoFailed(true)}
                className="h-9 w-9 object-contain rounded-md bg-white"
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-amber-50 border border-amber-200 text-amber-700">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
            )}
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-slate-900">
                {companyInfo.shortName}
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-slate-500">
                {companyInfo.entitySuffix}
              </span>
            </div>
          </a>

          {/* Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden border-t border-slate-200 bg-white"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-200">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
