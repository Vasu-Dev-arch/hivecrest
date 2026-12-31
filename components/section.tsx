import { useId, type ReactNode } from "react";
import { Choreography } from "@/components/choreography";
import { cx } from "@/lib/cx";

type SectionProps = {
  id?: string;
  /** Neighbouring sections alternate surfaces. */
  surface?: "canvas" | "ivory";
  /** `neutral` for anything GJ Global. A gold eyebrow means Hivecrest-built. */
  tone?: "gold" | "neutral";
  /** Only where approved copy exists for it. */
  eyebrow?: string;
  heading: string;
  headingLevel?: 1 | 2;
  /** Only where approved copy exists for it. */
  intro?: string;
  children?: ReactNode;
};

/** The shared rhythm for a light section: eyebrow, heading, intro, then content. */
export function Section({
  id,
  surface = "canvas",
  tone = "gold",
  eyebrow,
  heading,
  headingLevel = 2,
  intro,
  children,
}: SectionProps) {
  const headingId = useId();
  const Heading = headingLevel === 1 ? "h1" : "h2";

  const header = (
    <>
      {eyebrow && (
        <p
          className={cx(
            "type-eyebrow mb-4",
            tone === "neutral" ? "text-muted" : "text-accent",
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
    </>
  );

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx(
        "scroll-mt-(--header-h) py-16 lg:py-28",
        surface === "ivory" ? "bg-ivory" : "bg-canvas",
      )}
    >
      <div className="wrap">
        {/* A page title is on screen at load, so it doesn't wait for a script. */}
        {headingLevel === 1 ? (
          <div className="motion-safe:animate-rise">{header}</div>
        ) : (
          <Choreography>{header}</Choreography>
        )}
        {children && <div className="mt-10 lg:mt-12">{children}</div>}
      </div>
    </section>
  );
}
