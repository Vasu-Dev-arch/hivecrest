import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ProductEmblem } from "@/components/product-emblem";
import { hero } from "@/content/home";
import {
  fleetManagementSystem,
  hims,
  serviceDesk,
  type Product,
} from "@/content/products";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import logo from "@/public/assets/logo.png";

/**
 * Hero illustration: the three in-house platforms as one dashboard. Every label is a
 * real module name, and a selection steps through them so the card reads as running
 * software. It shows no figures, because there are none to show.
 */
export function OperationsPreview({ className }: { className?: string }) {
  return (
    <figure
      className={cx(
        "on-dark @container relative overflow-hidden rounded-2xl bg-obsidian-900 p-2 shadow-[0_40px_80px_-40px_rgb(17_17_19/0.6)] ring-1 ring-white/10",
        className,
      )}
    >
      {/* A light that crosses the top edge now and then. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
      >
        <span className="block h-full w-1/3 bg-linear-to-r from-transparent via-accent to-transparent motion-safe:animate-sheen" />
      </span>

      <figcaption className="flex items-center gap-2.5 px-3 pt-2 pb-3 text-[0.9375rem] font-semibold">
        <Image src={logo} alt="" sizes="20px" className="size-5" />
        {hero.previewTitle}
        <span aria-hidden className="relative ml-auto grid size-4 place-items-center">
          <span className="absolute size-1.5 rounded-full bg-accent motion-safe:animate-beacon" />
          <span className="size-1.5 rounded-full bg-accent" />
        </span>
      </figcaption>

      <div className="grid gap-2 @md:grid-cols-2">
        <Panel
          name={hero.previewNames.fleet}
          product={fleetManagementSystem}
          visual={<RouteLine />}
          beat="1.7s"
          wide
        />
        <Panel
          name={hero.previewNames.serviceDesk}
          product={serviceDesk}
          visual={<VoiceBars />}
          beat="2.3s"
        />
        <Panel
          name={hero.previewNames.hims}
          product={hims}
          visual={<PulseLine />}
          beat="2s"
        />
      </div>
    </figure>
  );
}

function Panel({
  name,
  product,
  visual,
  beat,
  wide = false,
}: {
  name: string;
  product: Product;
  visual: ReactNode;
  /** How long the selection rests on each module. */
  beat: string;
  wide?: boolean;
}) {
  const modules = product.modules.slice(0, wide ? 4 : 3);

  return (
    <div
      className={cx(
        "grid content-start gap-4 rounded-lg border border-line bg-obsidian-800 p-4",
        wide && "@md:col-span-2 @md:grid-cols-2 @md:gap-x-6",
      )}
    >
      <div className="grid content-between gap-4">
        <div className="flex items-center gap-3">
          <ProductEmblem slug={product.slug} size="sm" />
          <p className="text-sm leading-snug font-semibold">
            {name}
            <span className="block text-xs font-normal text-muted">
              {ui.moduleCount(product.modules.length)}
            </span>
          </p>
        </div>
        <div
          aria-hidden
          className={cx("flex items-center text-accent", wide ? "h-12" : "h-9")}
        >
          {visual}
        </div>
      </div>

      <ul
        className="relative border-b border-line"
        style={
          {
            "--rows": modules.length,
            "--row-h": "2rem",
            "--scan-beat": beat,
          } as CSSProperties
        }
      >
        <li
          aria-hidden
          className="scan-bar pointer-events-none absolute inset-x-0 top-0 h-(--row-h) border-l-2 border-accent bg-white/6"
        />
        {modules.map((module) => (
          <li
            key={module.slug}
            className="flex h-(--row-h) items-center border-t border-line px-3 text-[0.8125rem] leading-none text-foreground/80"
          >
            <span className="truncate">{module.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A trip between stops. */
function RouteLine() {
  const path = "M6 30C54 30 52 8 98 8S152 30 192 26 224 10 234 10";

  return (
    <svg viewBox="0 0 240 40" fill="none" className="h-full w-full">
      <path d={path} stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <path
        d={path}
        pathLength="100"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="6 44"
        className="motion-safe:animate-dash"
      />
      {[
        [6, 30],
        [98, 8],
        [234, 10],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="4"
          stroke="currentColor"
          strokeWidth="1.5"
          className="fill-obsidian-800"
        />
      ))}
    </svg>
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
