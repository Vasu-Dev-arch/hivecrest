"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
} from "react";
import type { NavProduct } from "@/components/nav-links";
import { ProductEmblem } from "@/components/product-emblem";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { routes } from "@/lib/routes";

const OPEN_DELAY = 120;
const CLOSE_DELAY = 250;

/** Desktop `Products` button and panel. Opens on click, or on hover after a beat. */
export function ProductsMenu({
  products,
  pathname,
}: {
  products: readonly NavProduct[];
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // A click right after a hover-open should keep the panel, not snap it shut.
  const openedByHover = useRef(false);

  // Close when the route changes by any means, including the back button.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  const isOverview = pathname === routes.products;
  const isCurrentSection =
    isOverview || products.some(({ href }) => href === pathname);

  function show(next: boolean) {
    clearTimeout(timer.current);
    openedByHover.current = false;
    setOpen(next);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;

    function close() {
      clearTimeout(timer.current);
      openedByHover.current = false;
      setOpen(false);
    }
    function onPointerDown(event: globalThis.PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) close();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      close();
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function onPointerEnter(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    if (open) return;
    timer.current = setTimeout(() => {
      openedByHover.current = true;
      setOpen(true);
    }, OPEN_DELAY);
  }

  function onPointerLeave(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    if (open) timer.current = setTimeout(() => show(false), CLOSE_DELAY);
  }

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget;
    if (next && !event.currentTarget.contains(next)) show(false);
  }

  return (
    <div
      ref={rootRef}
      className="relative flex h-full items-center"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={onBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => show(openedByHover.current || !open)}
        data-active={isCurrentSection}
        className={cx(
          "nav-underline flex cursor-pointer items-center gap-1.5 py-2 text-base font-medium transition-colors hover:text-foreground",
          open || isCurrentSection ? "text-foreground" : "text-muted",
        )}
      >
        {ui.nav.products}
        <ChevronDown
          aria-hidden
          className={cx("size-4 transition-transform", open && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        className={cx(
          "absolute top-full -left-6 w-116 origin-top rounded-xl border border-line bg-white p-2 shadow-[0_24px_48px_-24px_rgb(17_17_19/0.35)]",
          // Visibility only animates on the way out, so the panel is usable at once.
          open
            ? "visible translate-y-0 opacity-100 transition-[opacity,translate] duration-200"
            : "invisible -translate-y-1.5 opacity-0 transition-[opacity,translate,visibility] duration-200",
        )}
      >
        <ul>
          {products.map((product) => {
            const isCurrent = product.href === pathname;
            return (
              <li key={product.slug}>
                <Link
                  href={product.href}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => show(false)}
                  className="relative flex min-h-14 items-center gap-3.5 rounded-md px-3 py-2.5 transition-colors hover:bg-ivory"
                >
                  {isCurrent && (
                    <span
                      aria-hidden
                      className="absolute inset-y-2.5 left-0 w-0.5 bg-gold"
                    />
                  )}
                  <ProductEmblem slug={product.slug} size="sm" />
                  <span className="flex min-w-0 flex-col">
                    <span className="text-base leading-snug font-semibold">
                      {product.name}
                    </span>
                    <span className="text-sm text-muted">
                      {product.audience}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={routes.products}
          aria-current={isOverview ? "page" : undefined}
          onClick={() => show(false)}
          className="group mt-2 flex min-h-12 items-center justify-between rounded-md border-t border-line px-3 text-base font-semibold transition-colors hover:bg-ivory"
        >
          {ui.productsOverview}
          <ArrowRight
            aria-hidden
            className="size-4 text-accent transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );
}
