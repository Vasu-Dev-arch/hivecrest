import type { CSSProperties, ReactNode } from "react";
import { PulseLine, VoiceBars } from "@/components/operations-preview";
import { ProductEmblem } from "@/components/product-emblem";
import type { Product } from "@/content/products";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

const visuals: Record<string, ReactNode> = {
  "fleet-management-system": <FleetVisual />,
  "service-desk": <ServiceDeskVisual />,
  hims: <HimsVisual />,
};

/**
 * An illustrative interface for one product: its real module list beside a schematic
 * of the kind of work it handles. Deliberately abstract. There are no screenshots to
 * show yet, and it carries no figures or sample data.
 */
export function ProductSchematic({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  return (
    <figure
      role="img"
      aria-label={ui.preview(product.name)}
      className={cx(
        "on-dark relative overflow-hidden rounded-2xl bg-obsidian-900 p-2 shadow-[0_40px_80px_-44px_rgb(17_17_19/0.65)] ring-1 ring-white/10",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden">
        <span className="block h-full w-1/3 bg-linear-to-r from-transparent via-accent to-transparent motion-safe:animate-sheen" />
      </span>

      <div className="flex items-center gap-2.5 px-2 pt-1.5 pb-2.5">
        <ProductEmblem slug={product.slug} size="sm" />
        <span className="truncate text-sm font-semibold">{product.name}</span>
        <span className="relative ml-auto grid size-4 shrink-0 place-items-center">
          <span className="absolute size-1.5 rounded-full bg-accent motion-safe:animate-beacon" />
          <span className="size-1.5 rounded-full bg-accent" />
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-2">
        <ul
          className="relative rounded-lg border border-line bg-obsidian-800 py-2"
          style={
            {
              "--rows": product.modules.length,
              "--row-h": "1.875rem",
              "--scan-beat": "1.9s",
            } as CSSProperties
          }
        >
          <li className="scan-bar absolute inset-x-0 top-2 h-(--row-h) border-l-2 border-accent bg-white/6" />
          {product.modules.map((module) => (
            <li
              key={module.slug}
              className="flex h-(--row-h) items-center gap-2.5 px-3 text-xs leading-none"
            >
              <span className="text-accent tabular-nums">{module.n}</span>
              <span className="truncate text-foreground/80">{module.name}</span>
            </li>
          ))}
        </ul>

        <div className="grid min-h-52 rounded-lg border border-line bg-obsidian-800 p-3 lg:p-4">
          {visuals[product.slug]}
        </div>
      </div>
    </figure>
  );
}

/** A placeholder line of text. */
function Line({ width, className }: { width: string; className?: string }) {
  return (
    <span
      className={cx("block h-1.5 rounded-full bg-white/12", className)}
      style={{ width }}
    />
  );
}

const frame =
  "relative overflow-hidden rounded-md border border-line bg-obsidian-900";

/** Trips across a map, then the list they belong to. */
function FleetVisual() {
  const route = "M18 118C70 118 62 40 124 44S176 104 226 92 262 34 286 30";

  return (
    <div className="grid grid-rows-[1fr_auto] gap-3">
      <div className={cx(frame, "min-h-28")}>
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
          <path d={route} stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5" />
          <path
            d={route}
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
      </div>
      <div className="grid gap-2.5">
        {["72%", "54%", "64%"].map((width, index) => (
          <div key={width} className="flex items-center gap-2.5">
            <span
              className={cx(
                "size-1.5 shrink-0 rounded-full",
                index === 1 ? "bg-white/25" : "bg-accent",
              )}
            />
            <Line width={width} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** A call being heard, then written down turn by turn. */
function ServiceDeskVisual() {
  const turns = [
    { width: "68%", own: false },
    { width: "46%", own: true },
    { width: "58%", own: false },
    { width: "36%", own: true },
  ];

  return (
    <div className="grid grid-rows-[auto_1fr] gap-3">
      <div className={cx(frame, "h-16 px-3 py-2.5 text-accent")}>
        <VoiceBars />
      </div>
      <div className="grid content-center gap-2.5">
        {turns.map(({ width, own }, index) => (
          <span
            key={index}
            className={cx(
              "block h-4 rounded-full motion-safe:animate-write",
              own
                ? "ml-auto origin-right bg-accent/25"
                : "origin-left border border-line bg-white/6",
            )}
            style={{ width, animationDelay: `${index * 700}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

/** Which cells of the schedule are marked. A fixed pattern, not data. */
const MARKED_SLOTS = new Set([1, 4, 9, 10, 15, 19, 22, 26]);

/** A patient record, a monitor trace and a week of slots. */
function HimsVisual() {
  return (
    <div className="grid grid-rows-[auto_auto_1fr] gap-3">
      <div className="flex items-center gap-3">
        <span className="size-9 shrink-0 rounded-full border border-line bg-white/6" />
        <span className="grid flex-1 gap-2">
          <Line width="62%" className="bg-white/20" />
          <Line width="40%" />
        </span>
      </div>
      <div className={cx(frame, "h-14 px-2 text-accent")}>
        <PulseLine />
      </div>
      <div className="grid grid-cols-7 content-center gap-1.5">
        {Array.from({ length: 28 }, (_, slot) => (
          <span
            key={slot}
            className={cx(
              "h-3.5 rounded-sm",
              MARKED_SLOTS.has(slot) ? "bg-accent/45" : "bg-white/7",
            )}
          />
        ))}
      </div>
    </div>
  );
}
