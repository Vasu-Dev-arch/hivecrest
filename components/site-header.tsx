"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { buttonClass } from "@/components/button-class";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { ProductsMenu } from "@/components/products-menu";
import { ui } from "@/content/ui";
import { useCtaInView } from "@/lib/cta-visibility";
import { cx } from "@/lib/cx";
import { contactHref, routes } from "@/lib/routes";

/** Only what the navigation needs, so module copy stays out of the client bundle. */
export type NavProduct = {
  slug: string;
  href: string;
  name: string;
  audience: string;
};

const links = [
  { href: routes.gjGlobal, label: ui.nav.gjGlobal },
  { href: routes.about, label: ui.nav.about },
];

export function SiteHeader({ products }: { products: readonly NavProduct[] }) {
  const pathname = usePathname();
  const isScrolled = useIsScrolled();
  const isCtaInView = useCtaInView();
  const interest = products.find(({ href }) => href === pathname)?.slug;

  return (
    <header
      className={cx(
        "sticky top-0 z-40 h-(--header-h) border-b bg-obsidian-900 transition-colors",
        isScrolled ? "border-line" : "border-transparent",
      )}
    >
      <div className="wrap flex h-full items-center">
        <Logo />

        <nav
          aria-label={ui.mainNav}
          className="ml-auto hidden h-full lg:flex"
        >
          <ProductsMenu products={products} pathname={pathname} />
          {links.map(({ href, label }) => {
            const isCurrent = href === pathname;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={cx(
                  "relative flex h-full items-center px-4 text-base font-medium transition-colors hover:text-foreground",
                  isCurrent
                    ? "text-foreground after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-gold"
                    : "text-muted",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Below lg the pseudo-element extends the 40px pill to a 48px target. */}
        <Link
          href={contactHref(interest)}
          aria-current={pathname === routes.contact ? "page" : undefined}
          className={buttonClass(
            isCtaInView ? "outline" : "gold",
            "ml-auto h-10 px-4 text-[0.9375rem] after:absolute after:-inset-1 max-[22.5rem]:px-3 max-[22.5rem]:text-sm lg:ml-4 lg:h-11 lg:px-6 lg:text-base",
          )}
        >
          {ui.cta}
        </Link>

        <div className="ml-2 lg:hidden">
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
