import Link from "next/link";
import { buttonClass } from "@/components/button-class";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { contactHref } from "@/lib/routes";

type GetInTouchProps = {
  /** Slug that preselects the form's "Interested in" field. */
  interest?: string;
  className?: string;
  onClick?: () => void;
};

/** The site's single call to action. */
export function GetInTouch({ interest, className, onClick }: GetInTouchProps) {
  return (
    <Link
      href={contactHref(interest)}
      onClick={onClick}
      className={buttonClass(cx("h-12 px-7 text-base", className))}
    >
      {ui.cta}
    </Link>
  );
}
