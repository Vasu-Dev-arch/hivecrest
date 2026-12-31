"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { EmailLink } from "@/components/email-link";
import { GetInTouch } from "@/components/get-in-touch";
import { Logo } from "@/components/logo";
import { navLinks, type NavProduct } from "@/components/nav-links";
import { ProductEmblem } from "@/components/product-emblem";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { routes } from "@/lib/routes";

/**
 * Full-screen menu below `lg`. A native modal dialog keeps focus inside, makes the
 * page behind inert, closes on Esc and returns focus to the menu button.
 */
export function MobileMenu({
  products,
  pathname,
  interest,
}: {
  products: readonly NavProduct[];
  pathname: string;
  interest?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  function open() {
    dialogRef.current?.showModal();
    closeRef.current?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  // Close when the route changes by any means, including the back button.
  useEffect(() => {
    close();
  }, [pathname]);

  // Close when the desktop navigation takes over; a hidden modal would block the page.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={ui.openMenu}
        onClick={open}
        className="-mr-3 flex size-12 cursor-pointer items-center justify-center lg:hidden"
      >
        <Menu aria-hidden className="size-6" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={ui.menu}
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none flex-col bg-canvas text-foreground open:flex lg:hidden"
      >
        <div className="wrap flex h-(--header-h) shrink-0 items-center justify-between">
          <Logo onClick={close} />
          <button
            ref={closeRef}
            type="button"
            aria-label={ui.closeMenu}
            onClick={close}
            className="-mr-3 flex size-12 cursor-pointer items-center justify-center"
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>

        <nav
          aria-label={ui.mainNav}
          className="wrap min-h-0 flex-1 overflow-y-auto overscroll-contain py-4"
        >
          <p id="mobile-products" className="py-2 text-sm text-muted">
            {ui.nav.products}
          </p>
          <ul aria-labelledby="mobile-products" className="divide-y divide-line">
            {products.map((product) => (
              <li key={product.slug}>
                <MenuLink
                  href={product.href}
                  isCurrent={product.href === pathname}
                  onClick={close}
                >
                  <span className="flex items-center gap-3.5">
                    <ProductEmblem slug={product.slug} size="sm" />
                    <span className="flex min-w-0 flex-col">
                      <span className="leading-snug font-semibold">
                        {product.name}
                      </span>
                      <span className="text-sm text-muted">
                        {product.audience}
                      </span>
                    </span>
                  </span>
                </MenuLink>
              </li>
            ))}
            <li>
              <MenuLink
                href={routes.products}
                isCurrent={pathname === routes.products}
                onClick={close}
              >
                <span className="flex items-center gap-2 font-semibold">
                  {ui.productsOverview}
                  <ArrowRight aria-hidden className="size-4 text-accent" />
                </span>
              </MenuLink>
            </li>
          </ul>
          <ul className="divide-y divide-line border-t border-line">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <MenuLink
                  href={href}
                  isCurrent={href === pathname}
                  onClick={close}
                >
                  <span className="font-semibold">{label}</span>
                </MenuLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wrap shrink-0 border-t border-line pt-4 pb-6 text-center">
          <GetInTouch interest={interest} className="w-full" onClick={close} />
          <p className="mt-4 text-sm text-muted">
            <EmailLink />
          </p>
        </div>
      </dialog>
    </>
  );
}

function MenuLink({
  href,
  isCurrent,
  onClick,
  children,
}: {
  href: string;
  isCurrent: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      onClick={onClick}
      className={cx(
        "relative flex min-h-13 flex-col justify-center py-2.5 pr-10 transition-colors active:bg-ivory",
        isCurrent &&
          "after:absolute after:right-0 after:h-0.5 after:w-6 after:bg-gold",
      )}
    >
      {children}
    </Link>
  );
}
