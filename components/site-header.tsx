"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { buttonClass } from "@/components/button-class";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { navLinks, type NavProduct } from "@/components/nav-links";
import { ProductsMenu } from "@/components/products-menu";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { contactHref } from "@/lib/routes";

export function SiteHeader({ products }: { products: readonly NavProduct[] }) {
  const pathname = usePathname();
  const isScrolled = useIsScrolled();
  const interest = products.find(({ href }) => href === pathname)?.slug;

  return (
    // On product pages, components/product-subnav.tsx sets `data-bar` on <html> to
    // slide this bar away while its own bar takes the top of the screen.
    <header
      data-site-header
      className={cx(
        "sticky top-0 z-40 h-(--header-h) border-b bg-canvas transition-[translate,border-color] duration-300 ease-settle in-data-[bar=product]:-translate-y-full",
        isScrolled ? "border-foreground/15" : "border-line",
      )}
    >
      <div className="wrap flex h-full items-center gap-3 max-[22.5rem]:gap-2">
        <Logo />

        <nav
          aria-label={ui.mainNav}
          className="ml-auto hidden h-full items-center gap-7 lg:flex"
        >
          <ProductsMenu products={products} pathname={pathname} />
          {navLinks.map(({ href, label }) => {
            const isCurrent = href === pathname;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                data-active={isCurrent}
                className={cx(
                  "nav-underline py-2 text-base font-medium transition-colors hover:text-foreground",
                  isCurrent ? "text-foreground" : "text-muted",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Below lg the pseudo-element extends the 40px button to a 48px target. */}
        <Link
          href={contactHref(interest)}
          className={buttonClass(
            "ml-auto h-10 shrink-0 px-3.5 text-[0.9375rem] after:absolute after:-inset-1 max-[22.5rem]:px-3 max-[22.5rem]:text-sm lg:ml-5 lg:h-11 lg:px-5 lg:text-base",
          )}
        >
          {ui.cta}
        </Link>

        <div className="-ml-1 shrink-0 lg:hidden">
          <MobileMenu
            products={products}
            pathname={pathname}
            interest={interest}
          />
        </div>
      </div>
    </header>
  );
}

function subscribeToScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

function useIsScrolled() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 0,
    () => false,
  );
}
