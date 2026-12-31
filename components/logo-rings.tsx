import Image from "next/image";
import { cx } from "@/lib/cx";
import logo from "@/public/assets/logo.png";

const turning = "origin-center motion-safe:animate-orbit";

/**
 * The Hivecrest emblem inside two hairline rings, with three small dots drifting
 * round them in opposite directions. Reduced motion gets the still composition.
 */
export function LogoRings({ className }: { className?: string }) {
  return (
    <div
      className={cx("relative grid aspect-square place-items-center", className)}
    >
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        fill="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        <circle cx="200" cy="200" r="190" className="stroke-graphite/20" />
        <circle cx="200" cy="200" r="162" className="stroke-gold/35" />

        <g className={turning}>
          <circle cx="200" cy="10" r="3.5" className="fill-gold/80" />
          <circle cx="200" cy="390" r="3" className="fill-graphite/60" />
        </g>
        <g
          className={cx(
            turning,
            "motion-safe:[animation-direction:reverse] motion-safe:[animation-duration:70s]",
          )}
        >
          <circle cx="362" cy="200" r="3" className="fill-gold/80" />
        </g>
      </svg>
      <Image
        src={logo}
        alt=""
        sizes="(min-width: 64rem) 14rem, 10rem"
        className="relative w-[54%] drop-shadow-[0_18px_24px_rgb(17_17_19/0.18)] motion-safe:animate-float"
      />
    </div>
  );
}
