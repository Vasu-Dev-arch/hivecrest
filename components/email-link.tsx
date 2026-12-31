import { company } from "@/content/company";
import { cx } from "@/lib/cx";

/** The company email. May only wrap after the @, never mid-word. */
export function EmailLink({ className }: { className?: string }) {
  const [name, domain] = company.email.split("@");

  return (
    <a
      href={`mailto:${company.email}`}
      className={cx(
        "underline decoration-graphite decoration-1 underline-offset-[0.3em] transition-colors hover:decoration-foreground",
        className,
      )}
    >
      {name}@<wbr />
      {domain}
    </a>
  );
}
