import Link from "next/link";
import { buttonClass } from "@/components/button-class";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { contactHref } from "@/lib/routes";

type GetInTouchProps = {
  /** Slug that preselects the form's "Interested in" field. */
  interest?: string;
  /** `compact` fits inside a navigation bar. */
  size?: "regular" | "compact";
  className?: string;
  onClick?: () => void;
};

/** The site's call to action for making contact. */
export function GetInTouch({
  interest,
  size = "regular",
  className,
  onClick,
}: GetInTouchProps) {
  return (
    <Link
      href={contactHref(interest)}
      onClick={onClick}
      className={buttonClass(
        cx(
          size === "compact" ? "h-10 px-4 text-[0.9375rem]" : "h-12 px-7 text-base",
          className,
        ),
      )}
    >
      {ui.cta}
    </Link>
  );
}
