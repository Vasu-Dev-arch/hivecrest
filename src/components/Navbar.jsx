"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { brandAssets } from "@/data/brandAssets";
import { platforms } from "@/data/platforms";
import { ScrollProgressBeam } from "@/components/MotionFlow";

const EASE = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const pathname = usePathname();
  const [dropdownPath, setDropdownPath] = useState(null);
  const [mobilePath, setMobilePath] = useState(null);
  const [homeActive, setHomeActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const dropdownOpen = dropdownPath === pathname;
  const mobileOpen = mobilePath === pathname;

  const setDropdownOpen = (open) => {
    setDropdownPath((prev) =>
      typeof open === "function"
        ? open(prev === pathname)
          ? pathname
          : null
        : open
        ? pathname
        : null
    );
  };

  const setMobileOpen = (open) => {
    setMobilePath((prev) =>
      typeof open === "function"
        ? open(prev === pathname)
          ? pathname
          : null
        : open
        ? pathname
        : null
    );
  };

  const dropdownRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const handleDropdownEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDropdownPath(pathname);
  };

  const handleDropdownLeave = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setDropdownPath(null);
      closeTimeoutRef.current = null;
    }, 140);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background page scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  // Close mobile drawer if viewport crosses lg breakpoint
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const handleMedia = (e) => {
      if (e.matches) setMobilePath(null);
    };
    mql.addEventListener("change", handleMedia);
    return () => mql.removeEventListener("change", handleMedia);
  }, []);

  // Outside click & Escape handling for desktop dropdown and mobile drawer
  useEffect(() => {
    if (!dropdownOpen && !mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDropdownPath(null);
        setMobilePath(null);
      }
    };

    const handleMouseDown = (event) => {
      if (
        dropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownPath(null);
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
    ? "solutions"
    : pathname === "/collaboration"
    ? "partners"
    : pathname === "/"
    ? homeActive === "works"
      ? "solutions"
      : homeActive === "about"
      ? "vision"
      : homeActive
    : "";

  const linkClass = (tabKey) =>
    `relative py-2 transition-colors whitespace-nowrap rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
      activeTab === tabKey ? "text-ink" : "text-body hover:text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 h-[64px] lg:h-[72px] bg-canvas/95 backdrop-blur-md border-b border-line transition-shadow duration-200 ${
        scrolled ? "shadow-[0_4px_20px_rgba(20,18,16,0.05)]" : "shadow-none"
      }`}
    >
      <div className="mx-auto max-w-[1216px] px-4 sm:px-5 md:px-8 h-full">
        <div className="flex h-full items-center justify-between gap-3 lg:gap-6">
          {/* Left: Uniform Brand Lockup */}
          <Link
            href="/"
            onClick={() => {
              setDropdownOpen(false);
              setMobileOpen(false);
              setHomeActive("");
            }}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Image
              src={brandAssets.logo.src}
              width={brandAssets.logo.width}
              height={brandAssets.logo.height}
              alt={brandAssets.logo.alt}
              className="h-8 lg:h-9 w-auto object-contain shrink-0"
              priority
            />
            <span className="font-display text-[14px] sm:text-[15px] font-semibold tracking-tight text-ink whitespace-nowrap">
              Hivecrest Technologies
            </span>
          </Link>

          {/* Center: Desktop Navigation (Preserved) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {/* Solutions Dropdown */}
            <div
              ref={dropdownRef}
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
              className="relative"
            >
              <Link
                href="/#works"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                aria-current={activeTab === "solutions" ? "location" : undefined}
                onClick={() => setDropdownOpen(false)}
                onFocus={handleDropdownEnter}
                className={`${linkClass("solutions")} inline-flex items-center gap-1`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
                {activeTab === "solutions" && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                    aria-hidden="true"
                  />
                )}
              </Link>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.16, ease: EASE }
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
                        </span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/collaboration"
              aria-current={activeTab === "partners" ? "page" : undefined}
              className={linkClass("partners")}
            >
              <span>Our Collaborations</span>
              {activeTab === "partners" && (
                <span
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                  aria-hidden="true"
                />
              )}
            </Link>

            <Link
              href="/#about"
              aria-current={activeTab === "vision" ? "location" : undefined}
              className={linkClass("vision")}
            >
              <span>Vision</span>
              {activeTab === "vision" && (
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

          {/* Right: Single Clean Desktop CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/#contact"
              className="rounded-md bg-obsidian px-4 py-2.5 text-sm font-medium text-white hover:bg-raised transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile Drawer Toggle (44x44px target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 shrink-0 rounded-md border border-line text-ink hover:bg-stone transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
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
            initial={prefersReduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={
              prefersReduced ? { duration: 0 } : { duration: 0.22, ease: EASE }
            }
            className="lg:hidden absolute left-0 right-0 top-full min-h-[calc(100dvh-64px)] max-h-[calc(100dvh-64px)] overflow-y-auto bg-canvas border-b border-line shadow-[0_20px_40px_rgba(20,18,16,0.12)] flex flex-col justify-between"
          >
            <div className="mx-auto w-full max-w-[1216px] px-5 pt-4 pb-6 flex-1 flex flex-col">
              <p className="pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-gold-text">
                Solutions
              </p>

              <div className="divide-y divide-line/60 border-b border-line/60">
                {platforms.map((p) => {
                  const isActive = pathname === `/products/${p.slug}`;
                  return (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center min-h-[46px] py-2.5 text-[15px] font-medium transition-colors ${
                        isActive
                          ? "text-gold-text"
                          : "text-ink hover:text-gold-text"
                      }`}
                    >
                      {p.name}
                    </Link>
                  );
                })}

                <Link
                  href="/#works"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center min-h-[46px] py-2.5 text-[15px] font-medium transition-colors ${
                    pathname === "/" && activeTab === "solutions"
                      ? "text-gold-text"
                      : "text-ink hover:text-gold-text"
                  }`}
                >
                  All Solutions
                </Link>
              </div>

              <div className="mt-2 divide-y divide-line/60 border-b border-line/60">
                <Link
                  href="/collaboration"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center min-h-[46px] py-2.5 text-[15px] font-medium transition-colors ${
                    pathname === "/collaboration"
                      ? "text-gold-text"
                      : "text-ink hover:text-gold-text"
                  }`}
                >
                  Our Collaborations
                </Link>

                <Link
                  href="/#about"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center min-h-[46px] py-2.5 text-[15px] font-medium transition-colors ${
                    pathname === "/" && activeTab === "vision"
                      ? "text-gold-text"
                      : "text-ink hover:text-gold-text"
                  }`}
                >
                  Vision
                </Link>

                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center min-h-[46px] py-2.5 text-[15px] font-medium transition-colors ${
                    pathname === "/" && activeTab === "contact"
                      ? "text-gold-text"
                      : "text-ink hover:text-gold-text"
                  }`}
                >
                  Contact
                </Link>
              </div>

              <div className="mt-auto pt-6">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center min-h-[48px] px-4 rounded-md bg-obsidian hover:bg-gold active:bg-gold text-white text-sm font-medium transition-colors duration-300"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <ScrollProgressBeam />
    </header>
  );
}
