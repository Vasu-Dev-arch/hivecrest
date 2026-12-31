import Image from "next/image";
import { useId } from "react";
import { cx } from "@/lib/cx";
import logo from "@/public/assets/logo.png";

/**
 * A ring whose edge ripples like the strata of the logo.
 * Drawn around the centre of a 400 by 400 box.
 */
function strataRing(radius: number, amplitude: number, lobes: number) {
  const steps = 240;
  let path = "";
  for (let step = 0; step < steps; step++) {
    const angle = (step / steps) * Math.PI * 2;
    const r = radius + amplitude * Math.sin(angle * lobes);
    const x = 200 + r * Math.cos(angle);
    const y = 200 + r * Math.sin(angle);
    path += `${step === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${path}Z`;
}

const innerRing = strataRing(134, 4, 12);
const middleRing = strataRing(158, 6, 9);
const outerRing = strataRing(181, 3, 18);

const turning = "origin-center motion-safe:animate-orbit";

/**
 * The Hivecrest emblem with its strata set in motion: three rippled rings turn at
 * different speeds, a marker travels the middle one, and a faint ring leaves the
 * emblem every few seconds. Where the browser supports it, the rings also turn with
 * the page as it scrolls. Reduced motion gets the still composition.
 */
export function LogoOrbit({ className }: { className?: string }) {
  const gradientId = useId();
  const stroke = `url(#${gradientId})`;

  return (
    <div
      className={cx("relative grid aspect-square place-items-center", className)}
    >
      <div
        aria-hidden
        className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgb(200_136_22/0.18),transparent)]"
      />
      <div aria-hidden className="orbit-scroll absolute inset-0">
        <svg viewBox="0 0 400 400" fill="none" className="size-full overflow-visible">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e9b12a" />
              <stop offset="0.55" stopColor="#c88816" />
              <stop offset="1" stopColor="#5b544d" />
            </linearGradient>
          </defs>

          <circle cx="200" cy="200" r="198" className="stroke-line" />

          {[0, 2.5, 5].map((delay) => (
            <circle
              key={delay}
              cx="200"
              cy="200"
              r="196"
              className="origin-center stroke-gold opacity-0 motion-safe:animate-emanate"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}

          <path
            d={outerRing}
            strokeDasharray="2 6"
            className={cx(
              turning,
              "stroke-graphite/60 motion-safe:[animation-duration:170s]",
            )}
          />
          <path
            d={middleRing}
            stroke={stroke}
            strokeOpacity="0.55"
            className={cx(
              turning,
              "motion-safe:[animation-direction:reverse] motion-safe:[animation-duration:130s]",
            )}
          />
          <path
            d={innerRing}
            stroke={stroke}
            strokeOpacity="0.8"
            strokeWidth="1.25"
            className={turning}
          />

          {/* Two markers on opposite sides of one orbit. */}
          <circle
            cx="200"
            cy="200"
            r="158"
            pathLength="100"
            strokeDasharray="0.01 49.99"
            strokeLinecap="round"
            strokeWidth="6"
            className={cx(
              turning,
              "stroke-gold motion-safe:[animation-duration:44s]",
            )}
          />
        </svg>
      </div>
      <Image
        src={logo}
        alt=""
        sizes="(min-width: 64rem) 14rem, 10rem"
        className="relative w-[54%] drop-shadow-[0_18px_24px_rgb(17_17_19/0.18)] motion-safe:animate-float"
      />
    </div>
  );
}
