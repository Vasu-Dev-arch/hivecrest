"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Layers, Lock, Menu, X } from "lucide-react";
import { companyInfo } from "@/data/siteContent";

const navLinks = [
  { label: "Vision", href: "#about" },
  { label: "Platforms", href: "#works" },
  { label: "GJ Global", href: "#collaboration" },
  { label: "Founder", href: "#founder" },
];

const employeeLoginUrl =
  "https://elamanitech-management-system.intern2-b0a.workers.dev/";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-[#F9F8F5]/90 backdrop-blur-md border-b border-stone-200/90 h-[68px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex h-full items-center justify-between gap-6">
          {/* Left: Architectural Wordmark Lockup */}
          <a
            href="#"
            className="flex items-center gap-3 shrink-0 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
          >
            {!logoFailed ? (
              <img
                src={companyInfo.assets.logo}
                alt={`${companyInfo.name} logo`}
                onError={() => setLogoFailed(true)}
                className="h-8 w-8 object-contain shrink-0"
              />
            ) : (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-amber-50 border border-amber-200 text-amber-800">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
            )}
            <div className="flex items-center gap-3">
              <span className="text-[16px] font-bold tracking-tight text-[#111214] leading-none">
                Hivecrest
              </span>
              <span
                className="h-4 w-px bg-stone-300 hidden sm:block"
                aria-hidden="true"
              />
              <span className="text-xs font-mono uppercase tracking-[0.12em] text-stone-500 hidden sm:block leading-none">
                Technologies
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
                className="text-[13px] font-medium text-stone-600 hover:text-[#111214] transition-colors whitespace-nowrap rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={employeeLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-medium text-stone-600 hover:text-[#111214] px-3 py-2 rounded-md hover:bg-stone-200/60 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Employee Login</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#111214] hover:bg-stone-800 text-[#F9F8F5] text-[13px] font-medium px-4 py-2 rounded-md transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
              >
                Get in Touch
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="lg:hidden inline-flex items-center justify-center rounded-md border border-stone-200 bg-white p-2 text-stone-700 hover:bg-stone-100 hover:text-[#111214] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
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

      {/* Accessible Mobile Drawer (below lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.18, ease: "easeOut" }
            }
            className="lg:hidden border-b border-stone-200/90 bg-[#F9F8F5]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-200/60 hover:text-[#111214] transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <div className="pt-3 mt-2 border-t border-stone-200 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={employeeLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full sm:flex-1 items-center justify-center gap-1.5 border border-stone-300 bg-white hover:bg-stone-100 text-[#111214] h-10 px-4 rounded-md text-sm font-medium transition-colors"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Employee Login</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full sm:flex-1 items-center justify-center bg-[#111214] hover:bg-stone-800 text-[#F9F8F5] h-10 px-4 rounded-md text-sm font-medium transition-colors"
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
