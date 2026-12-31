import { useId, type ReactNode } from "react";
import { cx } from "@/lib/cx";

type SectionProps = {
  id?: string;
  /** Neighbouring sections alternate between the two surfaces. */
  surface?: 900 | 800;
  /** `graphite` for anything GJ Global. Gold means Hivecrest-built. */
  tone?: "gold" | "graphite";
  /** Only where approved copy exists for it. */
  eyebrow?: string;
  heading: string;
  headingLevel?: 1 | 2;
  /** Only where approved copy exists for it. */
  intro?: string;
  children?: ReactNode;
};

/** The shared rhythm for every section: eyebrow, heading, intro, then content. */
export function Section({
  id,
  surface = 900,
  tone = "gold",
  eyebrow,
  heading,
  headingLevel = 2,
  intro,
  children,
}: SectionProps) {
  const headingId = useId();
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx(
        "scroll-mt-(--header-h) py-16 lg:py-28",
        surface === 800 ? "bg-obsidian-800" : "bg-obsidian-900",
      )}
    >
      <div className="wrap">
        {eyebrow && (
          <p
            className={cx(
              "type-eyebrow mb-4",
              tone === "graphite" ? "text-graphite-light" : "text-gold",
            )}
          >
            {eyebrow}
          </p>
        )}
        <Heading
          id={headingId}
          className={headingLevel === 1 ? "type-h1 max-w-5xl" : "type-h2 max-w-4xl"}
        >
          {heading}
        </Heading>
        {intro && <p className="mt-5 max-w-[68ch] text-muted">{intro}</p>}
        {children && <div className="mt-10 lg:mt-12">{children}</div>}
      </div>
    </section>
  );
}
