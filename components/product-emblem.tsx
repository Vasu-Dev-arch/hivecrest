import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

const sizes = {
  xs: { tile: "size-5 rounded-sm", icon: "size-4", stroke: 3 },
  sm: { tile: "size-9 rounded-lg", icon: "size-6", stroke: 2.2 },
  md: { tile: "size-14 rounded-xl", icon: "size-9", stroke: 1.8 },
  lg: { tile: "size-18 rounded-2xl", icon: "size-12", stroke: 1.6 },
};

/** Moving parts keep their own centre while they turn or stretch. */
const part = "origin-center [transform-box:fill-box]";

const emblems: Record<string, ReactNode> = {
  // A truck on a moving road.
  "fleet-management-system": (
    <>
      <rect x="5" y="15" width="21" height="15" rx="2" />
      <path d="M26 20h8.5l6.5 6.5V30H26z" />
      <path d="M31 20v6.5h10" strokeOpacity="0.55" />
      <circle cx="13.5" cy="32.5" r="3.6" className="fill-obsidian-900" />
      <circle cx="33.5" cy="32.5" r="3.6" className="fill-obsidian-900" />
      <path
        d="M4 42h40"
        pathLength="100"
        strokeDasharray="10 10"
        strokeOpacity="0.6"
        className="motion-safe:animate-dash motion-safe:[animation-duration:3.2s]"
      />
    </>
  ),
  // A customer call, read by a workshop: speech bubble, voice bars and a hex nut.
  "service-desk": (
    <>
      <path d="M9 7h24a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H20l-7 6v-6H9a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4z" />
      {[
        [12, 15, 20],
        [16.5, 12, 23],
        [21, 14.5, 20.5],
        [25.5, 11.5, 23.5],
        [30, 15, 20],
      ].map(([x, top, bottom], index) => (
        <path
          key={x}
          d={`M${x} ${top}V${bottom}`}
          className={cx(part, "motion-safe:animate-voice")}
          style={{ animationDelay: `${index * -230}ms` }}
        />
      ))}
      <g
        className={cx(
          part,
          "motion-safe:animate-orbit motion-safe:[animation-duration:26s]",
        )}
      >
        <path
          d="M44 35.5l-3.5 6.06h-7L30 35.5l3.5-6.06h7z"
          className="fill-obsidian-900"
        />
        <circle cx="37" cy="35.5" r="2.5" />
      </g>
    </>
  ),
  // A hospital cross over a patient trace.
  hims: (
    <>
      <rect x="6" y="6" width="36" height="36" rx="8" />
      <path d="M21.5 11.5h5V15H30v5h-3.5v3.5h-5V20H18v-5h3.5z" />
      <path
        d="M6 32h9.5l2.5-4 4 8 3-6 1.5 2H42"
        strokeOpacity="0.35"
      />
      <path
        d="M6 32h9.5l2.5-4 4 8 3-6 1.5 2H42"
        pathLength="100"
        strokeDasharray="26 74"
        className="motion-safe:animate-dash motion-safe:[animation-duration:4.5s]"
      />
    </>
  ),
};

type ProductEmblemProps = {
  /** A product slug from content/products.ts. */
  slug: string;
  size?: keyof typeof sizes;
  className?: string;
};

/**
 * The mark for each in-house product, drawn for this site: a gold line emblem on an
 * obsidian tile. Decorative; the product name always sits beside it.
 */
export function ProductEmblem({
  slug,
  size = "md",
  className,
}: ProductEmblemProps) {
  const { tile, icon, stroke } = sizes[size];

  return (
    <span
      aria-hidden
      className={cx(
        "on-dark grid shrink-0 place-items-center bg-obsidian-900 text-accent ring-1 ring-white/10 ring-inset",
        tile,
        className,
      )}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={icon}
      >
        {emblems[slug]}
      </svg>
    </span>
  );
}
