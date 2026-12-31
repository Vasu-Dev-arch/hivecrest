"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { EmailLink } from "@/components/email-link";
import { GetInTouch } from "@/components/get-in-touch";
import { Logo } from "@/components/logo";
import type { NavProduct } from "@/components/site-header";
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

  const links = [
    { href: routes.gjGlobal, label: ui.nav.gjGlobal },
    { href: routes.about, label: ui.nav.about },
  ];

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
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none flex-col bg-obsidian-900 text-foreground open:flex lg:hidden"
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
          <ul aria-labelledby="mobile-products">
            {products.map((product) => (
              <li key={product.slug}>
                <MenuLink
                  href={product.href}
                  isCurrent={product.href === pathname}
                  onClick={close}
                >
                  <span className="leading-snug font-semibold">
                    {product.name}
                  </span>
                  <span className="text-sm text-muted">{product.audience}</span>
                </MenuLink>
              </li>
            ))}
          </ul>
          <ul className="mt-3 border-t border-line pt-3">
            {links.map(({ href, label }) => (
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
        "-mx-3.5 flex min-h-13 flex-col justify-center rounded-sm border-l-2 px-3 py-2 transition-colors active:bg-obsidian-700",
        isCurrent ? "border-gold" : "border-transparent",
      )}
    >
      {children}
    </Link>
  );
}
