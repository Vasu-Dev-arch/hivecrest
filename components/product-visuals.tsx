import { cx } from "@/lib/cx";

const TRIP = "M18 118C70 118 62 40 124 44S176 104 226 92 262 34 286 30";

/** Trips across a map. Fills its parent, which must be positioned. */
export function RouteMap() {
  return (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-size-[1.5rem_1.5rem] opacity-60" />
      <svg
        viewBox="0 0 304 148"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 size-full text-accent"
      >
        <path
          d="M10 28C80 60 150 8 210 34S270 120 298 126"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1.5"
          strokeDasharray="3 5"
        />
        <path d={TRIP} stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5" />
        <path
          d={TRIP}
          pathLength="100"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="7 93"
          className="motion-safe:animate-dash motion-safe:[animation-duration:6s]"
        />
        {[
          [18, 118],
          [124, 44],
          [226, 92],
          [286, 30],
        ].map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r="4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            className="fill-obsidian-900"
          />
        ))}
      </svg>
    </>
  );
}

const BAR_HEIGHTS = [
  28, 52, 40, 76, 96, 60, 34, 48, 88, 70, 44, 24, 38, 64, 100, 82, 56, 30, 46,
  74, 92, 58, 36, 50, 26,
];

/** A recorded call. */
export function VoiceBars({ className }: { className?: string }) {
  return (
    <div
      className={cx("flex h-full w-full items-center justify-between", className)}
    >
      {BAR_HEIGHTS.map((height, index) => (
        <span
          key={index}
          className="w-0.75 rounded-full bg-current motion-safe:animate-voice"
          style={{
            height: `${height}%`,
            animationDelay: `${(index % 7) * -210}ms`,
          }}
        />
      ))}
    </div>
  );
}

/** A patient monitor trace. */
export function PulseLine({ className }: { className?: string }) {
  const path =
    "M2 20H56L64 14L72 20H84L92 4L102 33L110 20H150L158 13L167 20H238";

  return (
    <svg
      viewBox="0 0 240 36"
      fill="none"
      className={cx("h-full w-full", className)}
    >
      <path d={path} stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <path
        d={path}
        pathLength="100"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="22 78"
        strokeDashoffset="0"
        className="motion-safe:animate-dash motion-safe:[animation-duration:5s]"
      />
    </svg>
  );
}
