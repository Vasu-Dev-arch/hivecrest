"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { buttonClass } from "@/components/button-class";
import { ui } from "@/content/ui";
import { trackCta } from "@/lib/cta-visibility";
import { cx } from "@/lib/cx";
import { contactHref } from "@/lib/routes";

type GetInTouchProps = {
  /** Slug that preselects the form's "Interested in" field. */
  interest?: string;
  /** `neutral` on GJ Global pages. */
  tone?: "gold" | "neutral";
  className?: string;
  onClick?: () => void;
};

/** The site's single call to action. */
export function GetInTouch({
  interest,
  tone = "gold",
  className,
  onClick,
}: GetInTouchProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    if (ref.current) return trackCta(ref.current);
  }, []);

  return (
    <Link
      ref={ref}
      href={contactHref(interest)}
      onClick={onClick}
      className={buttonClass(tone, cx("h-12 px-7 text-base", className))}
    >
      {ui.cta}
    </Link>
  );
}
