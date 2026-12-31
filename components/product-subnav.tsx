"use client";

import { useEffect, useRef, useState } from "react";
import { GetInTouch } from "@/components/get-in-touch";
import { ProductEmblem } from "@/components/product-emblem";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

/** Section ids on the product page, in page order. */
export const productSections = [
  { id: "overview", label: ui.product.overview },
  { id: "modules", label: ui.product.modulesShort },
  { id: "business-value", label: ui.product.value },
] as const;

/** Scroll this far in one direction before the bars swap, so a jitter can't flip them. */
const INTENT_PX = 6;
/** A section counts as current once its top is this close to the top of the screen. */
const SPY_OFFSET_PX = 160;

/**
 * The product bar: name, section links and the call to action. Scrolling down past
 * the product hero slides the site header away and this bar in; scrolling up hands
 * the top of the screen back. The header watches `data-bar` on <html>, so the two
 * are never shown together.
 */
export function ProductSubnav({ slug, name }: { slug: string; name: string }) {
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const hero = document.querySelector("[data-product-hero]");
    const header = document.querySelector("[data-site-header]");
    const sections = productSections.map(({ id }) => document.getElementById(id));
    let lastY = window.scrollY;
    let visible = false;
    let frame = 0;

    const show = (next: boolean) => {
      if (next === visible) return;
      visible = next;
      setShown(next);
      if (next) root.dataset.bar = "product";
      else delete root.dataset.bar;
    };

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const pastHero = hero ? hero.getBoundingClientRect().bottom <= 0 : false;

      if (!pastHero) {
        show(false);
        lastY = y;
      } else if (y > lastY + INTENT_PX) {
        show(true);
        lastY = y;
      } else if (y < lastY - INTENT_PX) {
        show(false);
        lastY = y;
      }

      let active = "";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= SPY_OFFSET_PX) {
          active = section.id;
        }
      }
      setCurrent(active);

      const range = root.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.scale = `${range > 0 ? Math.min(1, y / range) : 0} 1`;
      }
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    // Keyboard focus moving into the hidden site header brings it back.
    const onHeaderFocus = () => show(false);

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    header?.addEventListener("focusin", onHeaderFocus);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      header?.removeEventListener("focusin", onHeaderFocus);
      delete root.dataset.bar;
    };
  }, []);

  return (
    <div
      inert={!shown}
      className={cx(
        "fixed inset-x-0 top-0 z-40 h-14 border-b border-foreground/15 bg-canvas transition-[translate] duration-300 ease-settle print:hidden",
        shown ? "translate-y-0" : "-translate-y-full",
      )}
    >
      <div className="wrap flex h-full items-center gap-3 lg:gap-8">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0 })}
          className="flex min-w-0 cursor-pointer items-center gap-3 text-left"
        >
          <ProductEmblem slug={slug} size="sm" />
          <span className="truncate text-[0.9375rem] font-semibold lg:text-base">
            {name}
          </span>
        </button>

        <nav
          aria-label={ui.product.sections}
          className="ml-auto hidden h-full shrink-0 items-center gap-7 lg:flex"
        >
          {productSections.map(({ id, label }) => {
            const isCurrent = id === current;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isCurrent ? "location" : undefined}
                data-active={isCurrent}
                className={cx(
                  "nav-underline py-2 text-[0.9375rem] font-medium transition-colors hover:text-foreground",
                  isCurrent ? "text-foreground" : "text-muted",
                )}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <GetInTouch
          interest={slug}
          size="compact"
          className="ml-auto shrink-0 lg:ml-0"
        />
      </div>
      <div
        ref={progressRef}
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold [scale:0_1]"
      />
    </div>
  );
}
