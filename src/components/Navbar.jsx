"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Layers, Lock, Menu, X } from "lucide-react";
import { companyInfo } from "@/data/siteContent";
import { platforms } from "@/data/platforms";

const employeeLoginUrl =
  "https://elamanitech-management-system.intern2-b0a.workers.dev/";

export default function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoStatus, setLogoStatus] = useState("loading");
  const [homeActive, setHomeActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef(null);
  const logoRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (
      logoRef.current &&
      logoRef.current.complete &&
      logoRef.current.naturalWidth > 0
    ) {
      setLogoStatus("loaded");
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route navigation (e.g. browser back/forward)
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Outside click & Escape handling for desktop dropdown and mobile drawer
  useEffect(() => {
    if (!dropdownOpen && !mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    const handleMouseDown = (event) => {
      if (
        dropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [dropdownOpen, mobileOpen]);

  // Observe homepage sections only while on `/`
  useEffect(() => {
    if (pathname !== "/") return undefined;

    const ids = ["works", "about", "contact"];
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
          if (window.scrollY < 240) setHomeActive("");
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
        if (topId) setHomeActive(topId);
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const activeTab = pathname.startsWith("/products")
    ? "platforms"
    : pathname === "/collaboration"
    ? "collaboration"
    : pathname === "/"
    ? homeActive === "works"
      ? "platforms"
      : homeActive
    : "";

  const linkClass = (tabKey) =>
    `relative py-2 transition-colors whitespace-nowrap rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
      activeTab === tabKey ? "text-ink" : "text-body hover:text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 h-[72px] bg-canvas/95 backdrop-blur-md border-b border-line transition-shadow duration-200 ${
        scrolled ? "shadow-[0_4px_20px_rgba(20,18,16,0.05)]" : "shadow-none"
      }`}
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 h-full">
        <div className="flex h-full items-center justify-between gap-6">
          {/* Left: Brand Lockup */}
          <Link
            href="/"
            onClick={() => {
              setDropdownOpen(false);
              setMobileOpen(false);
              setHomeActive("");
            }}
            className="flex items-center gap-2.5 shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <img
              ref={logoRef}
              src={companyInfo.assets.logo}
              alt={`${companyInfo.name} logo`}
              onLoad={() => setLogoStatus("loaded")}
              onError={() => setLogoStatus("error")}
              className={
                logoStatus === "error"
                  ? "hidden"
                  : "h-9 w-auto object-contain shrink-0"
              }
            />
            {logoStatus === "error" && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-stone border border-line text-gold">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
            )}

            <span className="font-display text-[15px] font-bold tracking-tight text-ink whitespace-nowrap">
              {companyInfo.shortName}
            </span>
            <span
              className="hidden sm:block h-4 w-px bg-line"
              aria-hidden="true"
            />
            <span className="hidden sm:block font-mono text-[10px] tracking-[0.16em] text-body whitespace-nowrap">
              PVT. LTD.
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {/* Platforms Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((v) => !v)}
                className={`${linkClass("platforms")} inline-flex items-center gap-1 cursor-pointer`}
              >
                <span>Platforms</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
                {activeTab === "platforms" && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                    aria-hidden="true"
                  />
                )}
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="absolute left-0 top-[calc(100%+10px)] w-80 rounded-[10px] border border-line bg-canvas p-2 shadow-[0_16px_40px_rgba(20,18,16,0.08)]"
                  >
                    {platforms.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        onClick={() => setDropdownOpen(false)}
                        className={`block rounded-md px-3.5 py-3 transition-colors ${
                          pathname === `/products/${p.slug}`
                            ? "bg-stone"
                            : "hover:bg-stone/70"
                        }`}
                      >
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-ink">
                            {p.name}
                          </span>
                          <span className="font-mono text-[11px] text-gold-text shrink-0">
                            {p.modules.length} mod
                          </span>
                        </span>
                        <span className="mt-0.5 block text-xs text-body line-clamp-1">
                          {p.tagline}
                        </span>
                      </Link>
                    ))}

                    <div className="my-1 border-t border-line" />

                    <Link
                      href="/#works"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center justify-between rounded-md px-3.5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-gold-text hover:bg-stone/70 transition-colors"
                    >
                      <span>All In-House Platforms</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/collaboration"
              aria-current={activeTab === "collaboration" ? "page" : undefined}
              className={linkClass("collaboration")}
            >
              <span>Collaboration</span>
              {activeTab === "collaboration" && (
                <span
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                  aria-hidden="true"
                />
              )}
            </Link>

            <Link
              href="/#about"
              aria-current={activeTab === "about" ? "location" : undefined}
              className={linkClass("about")}
            >
              <span>About</span>
              {activeTab === "about" && (
                <span
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                  aria-hidden="true"
                />
              )}
            </Link>

            <Link
              href="/#contact"
              aria-current={activeTab === "contact" ? "location" : undefined}
              className={linkClass("contact")}
            >
              <span>Contact</span>
              {activeTab === "contact" && (
                <span
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                  aria-hidden="true"
                />
              )}
            </Link>
          </nav>

          {/* Right: Utility & Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={employeeLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-body hover:bg-stone hover:text-ink transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <Lock className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
              <span>Employee Login</span>
            </a>

            <Link
              href="/#contact"
              className="rounded-md bg-obsidian px-4 py-2.5 text-sm font-medium text-white hover:bg-raised transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-line text-ink hover:bg-stone transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
            }
            className="lg:hidden bg-canvas border-b border-line shadow-sm"
          >
            <div className="mx-auto max-w-[1216px] px-5 py-4 space-y-1">
              <p className="px-3 pt-1 pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-gold-text">
                Platforms
              </p>
              {platforms.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    pathname === `/products/${p.slug}`
                      ? "bg-stone text-ink"
                      : "text-body hover:bg-stone hover:text-ink"
                  }`}
                >
                  {p.name}
                </Link>
              ))}

              <div className="my-2 border-t border-line" />

              <Link
                href="/collaboration"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  pathname === "/collaboration"
                    ? "bg-stone text-ink"
                    : "text-body hover:bg-stone hover:text-ink"
                }`}
              >
                Collaboration
              </Link>

              <Link
                href="/#about"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-body hover:bg-stone hover:text-ink transition-colors"
              >
                About
              </Link>

              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-body hover:bg-stone hover:text-ink transition-colors"
              >
                Contact
              </Link>

              <div className="pt-3 mt-2 border-t border-line flex flex-col sm:flex-row gap-2.5">
                <a
                  href={employeeLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full sm:flex-1 items-center justify-center gap-1.5 h-11 px-4 rounded-md border border-line text-body hover:bg-stone hover:text-ink text-sm font-medium transition-colors"
                >
                  <Lock className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                  <span>Employee Login</span>
                </a>

                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full sm:flex-1 items-center justify-center h-11 px-4 rounded-md bg-obsidian hover:bg-raised text-white text-sm font-medium transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
