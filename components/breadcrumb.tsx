import Link from "next/link";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

type Crumb = { label: string; href?: string };

/** The way back up. The last item is the current page and is not a link. */
export function Breadcrumb({
  items,
  className,
}: {
  items: readonly Crumb[];
  className?: string;
}) {
  return (
    <nav aria-label={ui.breadcrumb} className={className}>
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted">
        {items.map(({ label, href }, index) => (
          <li key={label} className="flex min-w-0 items-center gap-2.5">
            {index > 0 && (
              <span aria-hidden className="text-foreground/30">
                /
              </span>
            )}
            {href ? (
              <Link
                href={href}
                className="py-1 underline decoration-transparent underline-offset-[0.3em] transition-colors hover:text-foreground hover:decoration-accent"
              >
                {label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={cx("truncate py-1 font-medium text-foreground")}
              >
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
