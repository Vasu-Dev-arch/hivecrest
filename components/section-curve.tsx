import { Choreography } from "@/components/choreography";
import { cx } from "@/lib/cx";

type Surface = "canvas" | "ivory" | "obsidian" | "footer";

const background: Record<Surface, string> = {
  canvas: "bg-canvas",
  ivory: "bg-ivory",
  obsidian: "bg-obsidian-900",
  footer: "bg-obsidian-950",
};

const fill: Record<Surface, string> = {
  canvas: "fill-canvas",
  ivory: "fill-ivory",
  obsidian: "fill-obsidian-900",
  footer: "fill-obsidian-950",
};

const isDark = (surface: Surface) =>
  surface === "obsidian" || surface === "footer";

/** The edge between two bands, drawn inside a 1440 by 36 strip. */
const shapes = {
  swell: "M0 22C300 44 560-4 900 14C1140 26 1320 10 1440 2",
  dip: "M0 4C260 4 480 34 760 30C1040 26 1200 6 1440 14",
  ridge: "M0 26C200 10 420 2 700 12C980 22 1180 34 1440 18",
};

type SectionCurveProps = {
  /** The surface of the section above. */
  from: Surface;
  /** The surface of the section below. */
  to: Surface;
  shape?: keyof typeof shapes;
  /** Mirrors the curve, so neighbouring dividers don't repeat. */
  flip?: boolean;
  /** `graphite` for anything GJ Global. Gold means Hivecrest-built. */
  tone?: "gold" | "graphite";
};

/**
 * A curved edge between two bands. Two fainter contour lines follow the edge on its
 * dark side, like the strata of the logo, and all three draw in as it scrolls into view.
 */
export function SectionCurve({
  from,
  to,
  shape = "swell",
  flip = false,
  tone = "gold",
}: SectionCurveProps) {
  const edge = shapes[shape];
  // The contour lines sit in whichever band is dark.
  const darkAbove = isDark(from) && !isDark(to);
  const edgeY = darkAbove ? 30 : 8;
  const step = darkAbove ? -10 : 10;

  return (
    <Choreography
      variant="curve"
      className={cx("relative -mb-px", background[from])}
    >
      <div aria-hidden className={cx("relative", flip && "-scale-x-100")}>
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-9 w-full lg:h-18"
        >
          <path
            d={`${edge}V80H0Z`}
            transform={`translate(0 ${edgeY})`}
            className={fill[to]}
          />
        </svg>
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          fill="none"
          className={cx(
            "curve-lines absolute inset-0 size-full overflow-visible",
            tone === "gold" ? "stroke-gold" : "stroke-graphite-light",
          )}
        >
          {[0.95, 0.42, 0.18].map((opacity, index) => (
            <path
              key={opacity}
              d={edge}
              transform={`translate(0 ${edgeY + step * index})`}
              strokeOpacity={opacity}
              strokeWidth={index === 0 ? 1.5 : 1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
    </Choreography>
  );
}
