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
    | "mask-quote";
  /** Milliseconds, to stagger neighbours. */
  delay?: number;
  className?: string;
  children?: ReactNode;
};

/** Reveals its children once, the first time they scroll into view. */
export function Choreography({
  variant = "strata-up",
  delay = 0,
  className,
  children,
}: ChoreographyProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) return revealOnScroll(ref.current);
  }, []);

  return (
    <div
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
    </div>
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
