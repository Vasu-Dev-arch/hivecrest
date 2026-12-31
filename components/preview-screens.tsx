import { Play } from "lucide-react";
import type { ReactNode } from "react";
import { PulseLine, RouteMap, VoiceBars } from "@/components/product-visuals";
import {
  fleetManagementSystem,
  hims,
  serviceDesk,
  type Product,
} from "@/content/products";
import { cx } from "@/lib/cx";

/**
 * Drawn stand-ins for the three products, shown in the hero until there are real
 * screenshots (see `previewSlides` in content/home.ts). Every label is a real module
 * name, and nothing here is a figure or sample data. Sizes are in `em` on purpose:
 * components/preview-window.tsx scales them with the window.
 */
export const previewScreens: Record<string, (props: { title: string }) => ReactNode> = {
  [serviceDesk.slug]: ServiceDeskScreen,
  [fleetManagementSystem.slug]: FleetScreen,
  [hims.slug]: HimsScreen,
};

function moduleName(product: Product, slug: string) {
  return product.modules.find((module) => module.slug === slug)?.name;
}

/** The parts every screen shares: the module menu and the title of the open one. */
function AppShell({
  title,
  product,
  current,
  children,
}: {
  title: string;
  product: Product;
  /** Slug of the open module. */
  current: string;
  children: ReactNode;
}) {
  return (
    <div className="grid size-full grid-cols-1 leading-[1.3] @md:grid-cols-[19.5em_minmax(0,1fr)]">
      <div className="hidden overflow-hidden border-r border-line py-[1.8em] @md:block">
        <p className="px-[0.95em] text-[1.3em] font-semibold">{title}</p>
        <ul className="mt-[1.4em] text-[0.92em]">
          {product.modules.slice(0, 8).map((module) => (
            <li
              key={module.slug}
              className={cx(
                "flex h-[3.1em] items-center border-l-2 px-[1.2em]",
                module.slug === current
                  ? "border-accent bg-white/6 font-medium"
                  : "border-transparent text-muted",
              )}
            >
              <span className="truncate">{module.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex min-h-0 min-w-0 flex-col gap-[1.2em] p-[1.8em]">
        <p className="truncate text-[1.7em] font-semibold tracking-[-0.01em]">
          {moduleName(product, current)}
        </p>
        {children}
      </div>
    </div>
  );
}

function Panel({
  title,
  className,
  children,
}: {
  title?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "flex min-h-0 min-w-0 flex-col gap-[1em] rounded-[0.6em] border border-line bg-obsidian-800 p-[1.1em]",
        className,
      )}
    >
      {title && <p className="truncate font-medium">{title}</p>}
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/** A placeholder line of text. */
function Line({ width, strong = false }: { width: string; strong?: boolean }) {
  return (
    <span
      className={cx(
        "block h-[0.55em] rounded-full",
        strong ? "bg-white/25" : "bg-white/12",
      )}
      style={{ width }}
    />
  );
}

/** A recorded call, its transcript, and what was read from it. */
function ServiceDeskScreen({ title }: { title: string }) {
  const turns = [
    { width: "78%", own: false },
    { width: "54%", own: true },
    { width: "66%", own: false },
    { width: "42%", own: true },
    { width: "72%", own: false },
  ];

  return (
    <AppShell title={title} product={serviceDesk} current="mom-ai-transcription">
      <div className="flex items-center gap-[1.4em] rounded-[0.6em] border border-line bg-obsidian-800 px-[1.4em] py-[1.1em] text-accent">
        <span className="grid size-[3.2em] shrink-0 place-items-center rounded-full bg-accent text-obsidian-900">
          <Play className="size-[1.4em] fill-current" />
        </span>
        <div className="h-[4em] min-w-0 flex-1">
          <VoiceBars />
        </div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[1em]">
        <Panel>
          <div className="absolute inset-0 flex flex-col justify-between">
            {turns.map(({ width, own }, index) => (
              <span
                key={index}
                className={cx(
                  "block h-[2.1em] rounded-[0.7em] motion-safe:animate-write",
                  own
                    ? "ml-auto origin-right bg-accent/30"
                    : "origin-left bg-white/10",
                )}
                style={{ width, animationDelay: `${index * 500}ms` }}
              />
            ))}
          </div>
        </Panel>
        <div className="grid min-h-0 grid-rows-2 gap-[1em]">
          <Panel title={moduleName(serviceDesk, "tone-analysis")}>
            <svg
              viewBox="0 0 120 32"
              preserveAspectRatio="none"
              fill="none"
              className="absolute inset-0 size-full text-accent"
            >
              <path
                d="M0 16H120"
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M0 20C14 20 18 28 32 26S50 8 64 12 82 22 94 14 110 4 120 5"
                stroke="currentColor"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </Panel>
          <Panel title={moduleName(serviceDesk, "call-classification")}>
            <div className="absolute inset-0 flex flex-col justify-evenly">
              {["70%", "48%", "60%"].map((width, index) => (
                <span key={width} className="flex items-center gap-[0.9em]">
                  <span
                    className={cx(
                      "size-[0.8em] shrink-0 rounded-[0.2em]",
                      index === 1 ? "bg-white/25" : "bg-accent",
                    )}
                  />
                  <Line width={width} />
                </span>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}

/** Relative bar heights: a shape, not data. */
const BARS = [42, 62, 52, 80, 70, 90, 100];

/** Vehicles on the map, their crews and a report. */
function FleetScreen({ title }: { title: string }) {
  return (
    <AppShell
      title={title}
      product={fleetManagementSystem}
      current="fleet-and-vehicle-management"
    >
      <div className="relative min-h-0 flex-[1.2] overflow-hidden rounded-[0.6em] border border-line">
        <RouteMap />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[1em]">
        <Panel title={moduleName(fleetManagementSystem, "driver-and-crew-management")}>
          <div className="absolute inset-0 flex flex-col justify-evenly">
            {["66%", "50%", "58%"].map((width, index) => (
              <span key={width} className="flex items-center gap-[0.9em]">
                <span className="size-[1.7em] shrink-0 rounded-full bg-white/15" />
                <Line width={width} />
                <span
                  className={cx(
                    "ml-auto size-[0.7em] shrink-0 rounded-full",
                    index === 1 ? "bg-white/25" : "bg-accent",
                  )}
                />
              </span>
            ))}
          </div>
        </Panel>
        <Panel title={moduleName(fleetManagementSystem, "analytics-and-reporting")}>
          <div className="absolute inset-0 flex items-end gap-[0.7em] border-b border-line">
            {BARS.map((height, index) => (
              <span
                key={height}
                className={cx(
                  "flex-1 rounded-t-[0.25em]",
                  index === BARS.length - 1 ? "bg-accent" : "bg-accent/40",
                )}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}

/** Which cells of the schedule are marked. A fixed pattern, not data. */
const MARKED_SLOTS = new Set([1, 4, 9, 10, 15, 19, 22, 26]);

/** A patient record, the outpatient schedule and lab results. */
function HimsScreen({ title }: { title: string }) {
  return (
    <AppShell title={title} product={hims} current="electronic-medical-records">
      <div className="flex items-center gap-[1.4em] rounded-[0.6em] border border-line bg-obsidian-800 p-[1.4em]">
        <span className="size-[4.4em] shrink-0 rounded-full bg-white/15" />
        <span className="grid flex-1 gap-[0.9em]">
          <Line width="70%" strong />
          <Line width="90%" />
          <Line width="52%" />
        </span>
        <span className="h-[5em] w-1/2 shrink-0 text-accent">
          <PulseLine />
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[1em]">
        <Panel title={moduleName(hims, "outpatient-management")}>
          <div className="absolute inset-0 grid auto-rows-fr grid-cols-7 gap-[0.5em]">
            {Array.from({ length: 28 }, (_, slot) => (
              <span
                key={slot}
                className={cx(
                  "rounded-[0.25em]",
                  MARKED_SLOTS.has(slot) ? "bg-accent/60" : "bg-white/8",
                )}
              />
            ))}
          </div>
        </Panel>
        <Panel title={moduleName(hims, "laboratory-management")}>
          <div className="absolute inset-0 flex flex-col justify-evenly">
            {[38, 64, 50, 78].map((position) => (
              <span
                key={position}
                className="relative block h-[0.55em] rounded-full bg-white/12"
              >
                <span
                  className="absolute top-1/2 size-[1.1em] -translate-1/2 rounded-full bg-accent"
                  style={{ left: `${position}%` }}
                />
              </span>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
