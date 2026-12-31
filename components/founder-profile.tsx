import Image from "next/image";
import { founder } from "@/content/company";
import { cx } from "@/lib/cx";
import portrait from "@/public/assets/founder.png";

/** The photo is already cut to a circle, so it is always shown whole. */
export function FounderPortrait({ className }: { className?: string }) {
  return (
    <div
      className={cx(
        "aspect-square rounded-full p-1.5 ring-1 ring-gold/50",
        className,
      )}
    >
      <Image
        src={portrait}
        alt={`${founder.name}, ${founder.title}`}
        sizes="(min-width: 64rem) 22rem, 12rem"
        className="size-full rounded-full"
      />
    </div>
  );
}

export function FounderSignature() {
  return (
    <p className="text-base">
      <span className="block text-xl font-semibold">{founder.name}</span>
      <span className="mt-1 block text-accent">{founder.title}</span>
      <span className="block text-muted">{founder.company}</span>
    </p>
  );
}
