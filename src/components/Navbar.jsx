"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Layers, Lock, Menu, X } from "lucide-react";
import { companyInfo } from "@/data/siteContent";
import { ScrollProgressThread } from "@/components/MotionPrimitives";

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
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-40 h-[72px] bg-[#FDFCFA]/92 backdrop-blur-md border-b border-[#E5DFD3] transition-shadow duration-200 ${
        scrolled ? "shadow-[0_4px_20px_rgba(20,18,16,0.05)]" : "shadow-none"
      }`}
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            }
            className="flex h-full items-center justify-between gap-6"
          >
            {/* Left: Logo + Brand */}
            <a
              href="#"
              onClick={() => setActiveId("")}
              className="flex items-center gap-2.5 shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F]"
            >
              {!logoFailed ? (
                <img
                  src={companyInfo.assets.logo}
                  alt={`${companyInfo.name} logo`}
                  onError={() => setLogoFailed(true)}
                  className="h-8 w-8 object-contain shrink-0"
                />
              ) : (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#FBF6EA] border border-[#E5DFD3] text-[#A8761A]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
              )}

              <span className="font-display font-bold text-[15px] tracking-tight text-[#141210] whitespace-nowrap">
                {companyInfo.shortName}
              </span>
              <span
                className="hidden sm:block h-4 w-px bg-[#E5DFD3]"
                aria-hidden="true"
              />
              <span className="hidden sm:block font-mono text-[10px] tracking-[0.16em] text-[#57524A] whitespace-nowrap">
                PVT. LTD.
              </span>
            </a>

            {/* Center Links with Sliding Brushed-Gold Indicator */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium text-[#57524A]"
            >
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative py-2 transition-colors whitespace-nowrap rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] ${
                      isActive
                        ? "text-[#141210]"
                        : "text-[#57524A] hover:text-[#141210]"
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
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B58423]"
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
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] font-medium text-[#57524A] hover:text-[#141210] hover:bg-[#F6F3EC] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F]"
              >
                <Lock className="w-3.5 h-3.5 text-[#A8761A]" aria-hidden="true" />
                <span>Employee Login</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#12110F] hover:bg-[#221F1A] text-white text-[13px] font-medium px-4 py-2.5 rounded-md transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDFCFA]"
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
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-[#E5DFD3] text-[#141210] hover:bg-[#F6F3EC] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </motion.div>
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
              className="lg:hidden bg-[#FDFCFA] border-b border-[#E5DFD3]"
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
                          ? "bg-[#F6F3EC] text-[#141210]"
                          : "text-[#57524A] hover:bg-[#F6F3EC] hover:text-[#141210]"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-[#E5DFD3] flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={employeeLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full sm:flex-1 items-center justify-center gap-1.5 h-11 px-4 rounded-md border border-[#E5DFD3] text-[#57524A] hover:bg-[#F6F3EC] hover:text-[#141210] text-sm font-medium transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5 text-[#A8761A]" aria-hidden="true" />
                    <span>Employee Login</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full sm:flex-1 items-center justify-center h-11 px-4 rounded-md bg-[#12110F] hover:bg-[#221F1A] text-white text-sm font-medium transition-colors"
                  >
                    Get in Touch
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Brushed-Gold Scroll Progress Hairline */}
        <ScrollProgressThread className="absolute inset-x-0 bottom-0" />
      </header>
  );
}
