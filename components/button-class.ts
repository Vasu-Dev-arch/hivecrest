import { cx } from "@/lib/cx";

/** The site's filled button: obsidian on light surfaces, gold on hover. */
export function buttonClass(className?: string) {
  return cx(
    "relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-obsidian-900 font-semibold whitespace-nowrap text-canvas transition-colors hover:bg-gold hover:text-obsidian-900",
    className,
  );
}
