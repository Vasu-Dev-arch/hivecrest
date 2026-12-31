import { Hospital, PhoneCall, Truck, type LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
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
 * real module name. It shows no figures, because there are none to show.
 */
export function OperationsPreview({ className }: { className?: string }) {
  return (
    <figure
      className={cx(
        "on-dark @container rounded-2xl bg-obsidian-900 p-2 shadow-[0_40px_80px_-40px_rgb(20_17_14/0.6)]",
        className,
      )}
    >
      <figcaption className="flex items-center gap-2.5 px-4 py-3 text-[0.9375rem] font-semibold">
        <Image src={logo} alt="" sizes="20px" className="size-5" />
        {hero.previewTitle}
      </figcaption>

      <div className="grid gap-2 @md:grid-cols-2">
        <Panel
          icon={Truck}
          name={hero.previewNames.fleet}
          product={fleetManagementSystem}
          visual={<RouteLine />}
          wide
        />
        <Panel
          icon={PhoneCall}
          name={hero.previewNames.serviceDesk}
          product={serviceDesk}
          visual={<VoiceBars />}
        />
        <Panel
          icon={Hospital}
          name={hero.previewNames.hims}
          product={hims}
          visual={<PulseLine />}
        />
      </div>
    </figure>
  );
}

function Panel({
  icon: Icon,
  name,
  product,
  visual,
  wide = false,
}: {
  icon: LucideIcon;
  name: string;
  product: Product;
  visual: ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={cx(
        "rounded-lg border border-line bg-obsidian-800 p-4",
        wide && "@md:col-span-2",
      )}
    >
      <div className={cx("grid gap-4", wide && "@md:grid-cols-2 @md:gap-6")}>
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md border border-line text-accent">
            <Icon aria-hidden className="size-4.5" />
          </span>
          <p className="text-sm leading-snug font-semibold">
            {name}
            <span className="block text-xs font-normal text-muted">
              {ui.moduleCount(product.modules.length)}
            </span>
          </p>
        </div>
        <div aria-hidden className="flex h-9 items-center text-accent">
          {visual}
        </div>
      </div>

      <ul className={cx("mt-4 grid", wide && "@md:grid-cols-2 @md:gap-x-6")}>
        {product.modules.slice(0, wide ? 4 : 3).map((module) => (
          <li
            key={module.slug}
            className="border-t border-line py-2 text-[0.8125rem] leading-snug text-muted"
          >
            {module.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A trip between stops. */
function RouteLine() {
  const path = "M6 28C54 28 52 8 98 8S152 28 192 24 224 10 234 10";

  return (
    <svg viewBox="0 0 240 36" fill="none" className="h-full w-full">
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
        [6, 28],
        [98, 8],
        [234, 10],
      ].map(([cx, cy]) => (
        <circle
          key={cx}
          cx={cx}
          cy={cy}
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
function VoiceBars() {
  return (
    <div className="flex h-full w-full items-center justify-between">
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
function PulseLine() {
  const path =
    "M2 20H56L64 14L72 20H84L92 4L102 33L110 20H150L158 13L167 20H238";

  return (
    <svg viewBox="0 0 240 36" fill="none" className="h-full w-full">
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
