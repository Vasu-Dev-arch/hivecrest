"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

type ChoreographyProps = {
  /** The hidden states live in globals.css under `[data-motion]`. */
  variant?:
    | "strata-up"
    | "aperture"
    | "slide-left"
    | "slide-right"
    | "shutter-x"
    | "mask-quote"
    /** Direct children arrive in turn. */
    | "cascade"
    /** A ruled row whose hairline draws in before its content. */
    | "ledger"
    /** Used by SectionCurve. */
    | "curve";
  as?: "div" | "ul" | "ol" | "li";
  /** Milliseconds, to stagger neighbours. */
  delay?: number;
  className?: string;
  children?: ReactNode;
};

/** Reveals its children once, the first time they scroll into view. */
export function Choreography({
  variant = "strata-up",
  as = "div",
  delay = 0,
  className,
  children,
}: ChoreographyProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Every allowed tag takes the same props, so one element type covers them all.
  const Tag = as as "div";

  useEffect(() => {
    if (ref.current) return revealOnScroll(ref.current);
  }, []);

  return (
    <Tag
      ref={ref}
      data-motion={variant}
      style={
        delay > 0
          ? ({ "--motion-delay": `${delay}ms` } as CSSProperties)
          : undefined
      }
      className={className}
    >
      {children}
    </Tag>
  );
}

let observer: IntersectionObserver | undefined;

/** Returns the cleanup function. */
function revealOnScroll(element: Element) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-visible", "");
        observer?.unobserve(target);
      }
    },
    // The tall top margin also reveals whatever a jump down the page skipped.
    { rootMargin: "99999px 0px -32px 0px" },
  );
  observer.observe(element);

  return () => observer?.unobserve(element);
}
