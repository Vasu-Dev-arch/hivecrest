import { Fragment } from "react";

type KineticHeadingProps = {
  as?: "h1" | "h2";
  id?: string;
  text: string;
  className?: string;
  /** Milliseconds before the first word moves. */
  delay?: number;
};

/**
 * A page title whose words rise into place one after another as the page loads.
 * Plain CSS, so the title is never hidden waiting for a script.
 */
export function KineticHeading({
  as: Tag = "h1",
  id,
  text,
  className,
  delay = 0,
}: KineticHeadingProps) {
  const words = text.split(" ");

  return (
    <Tag id={id} className={className}>
      {words.map((word, index) => (
        <Fragment key={index}>
          {/* The padding keeps descenders inside the clipping box. */}
          <span className="-mx-[0.04em] -mb-[0.14em] inline-block overflow-hidden px-[0.04em] pb-[0.14em] align-bottom">
            <span
              className="inline-block motion-safe:animate-word"
              style={{ animationDelay: `${delay + index * 55}ms` }}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
