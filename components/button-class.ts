import { cx } from "@/lib/cx";

const tones = {
  /** The site's filled button: obsidian on light surfaces, gold on hover. */
  solid: "bg-obsidian-900 text-canvas hover:bg-gold hover:text-obsidian-900",
  /** The hero's main action. */
  gold: "bg-gold text-obsidian-900 hover:bg-obsidian-900 hover:text-canvas",
  /** A second action beside a filled one. */
  outline: "border border-line bg-white text-foreground hover:border-foreground",
};

export function buttonClass(
  className?: string,
  tone: keyof typeof tones = "solid",
) {
  return cx(
    "relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors",
    tones[tone],
    className,
  );
}
