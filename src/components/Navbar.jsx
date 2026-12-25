"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { Layers, Lock, Menu, X } from "lucide-react";
import { companyInfo } from "@/data/siteContent";

const navLinks = [
  { label: "Platforms", href: "#works", id: "works" },
  { label: "Collaboration", href: "#collaboration", id: "collaboration" },
  { label: "Vision & Mission", href: "#about", id: "about" },
  { label: "Founder", href: "#founder", id: "founder" },
];

const employeeLoginUrl =
  "https://elamanitech-management-system.intern2-b0a.workers.dev/";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [activeId, setActiveId] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const ids = navLinks.map((item) => item.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });

        if (visibleMap.size === 0) {
          if (window.scrollY < 240) setActiveId("");
          return;
        }

        let topId = "";
        let topRatio = -1;
        ids.forEach((id) => {
          const ratio = visibleMap.get(id);
          if (ratio !== undefined && ratio > topRatio) {
            topRatio = ratio;
            topId = id;
          }
        });
        if (topId) setActiveId(topId);
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-40 h-[72px] bg-white/92 backdrop-blur-md border-b border-zinc-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex h-full items-center justify-between gap-6">
            {/* Left: Logo + Brand */}
            <a
              href="#"
              onClick={() => setActiveId("")}
              className="flex items-center gap-2.5 shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12]"
            >
              {!logoFailed ? (
                <img
                  src={companyInfo.assets.logo}
                  alt={`${companyInfo.name} logo`}
                  onError={() => setLogoFailed(true)}
                  className="h-8 w-8 object-contain shrink-0"
                />
              ) : (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F5F6F8] border border-zinc-200 text-amber-600">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
              )}

              <span className="font-display font-bold text-[15px] tracking-tight text-[#0E0F12] whitespace-nowrap">
                {companyInfo.shortName}
              </span>
              <span
                className="hidden sm:block h-4 w-px bg-zinc-300"
                aria-hidden="true"
              />
              <span className="hidden sm:block font-mono text-[10px] tracking-[0.16em] text-zinc-500 whitespace-nowrap">
                PVT. LTD.
              </span>
            </a>

            {/* Center Links with Sliding Indicator */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium text-zinc-600"
            >
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative py-2 transition-colors whitespace-nowrap rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12] ${
                      isActive
                        ? "text-[#0E0F12]"
                        : "text-zinc-600 hover:text-[#0E0F12]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-amber-600"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href={employeeLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] font-medium text-zinc-700 hover:bg-zinc-100 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12]"
              >
                <Lock className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                <span>Employee Login</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#0E0F12] hover:bg-zinc-800 text-white text-[13px] font-medium px-4 py-2.5 rounded-md transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12] focus-visible:ring-offset-2"
              >
                Get in Touch
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-zinc-200 text-[#0E0F12] hover:bg-[#F5F6F8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0F12]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence initial={false}>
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
                  : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
              }
              className="lg:hidden bg-white border-b border-zinc-200"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#F5F6F8] text-[#0E0F12]"
                          : "text-zinc-600 hover:bg-[#F5F6F8] hover:text-[#0E0F12]"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-zinc-200 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={employeeLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full sm:flex-1 items-center justify-center gap-1.5 h-11 px-4 rounded-md border border-zinc-200 text-zinc-700 hover:bg-zinc-100 text-sm font-medium transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                    <span>Employee Login</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full sm:flex-1 items-center justify-center h-11 px-4 rounded-md bg-[#0E0F12] hover:bg-zinc-800 text-white text-sm font-medium transition-colors"
                  >
                    Get in Touch
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
