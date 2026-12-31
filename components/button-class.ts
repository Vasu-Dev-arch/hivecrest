import { cx } from "@/lib/cx";

const variants = {
  /** The site's one filled action. Never two in the same viewport. */
  gold: "border-gold bg-gold text-obsidian-900 hover:border-amber hover:bg-amber",
  /** GJ Global pages, where gold is reserved for Hivecrest-built items. */
  neutral:
    "border-foreground bg-foreground text-obsidian-900 hover:border-muted hover:bg-muted",
  /** The header button while another call to action is on screen. */
  outline: "border-gold bg-transparent text-gold hover:bg-obsidian-700",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClass(variant: ButtonVariant, className?: string) {
  return cx(
    "relative inline-flex items-center justify-center rounded-full border font-semibold whitespace-nowrap transition-colors duration-200",
    variants[variant],
    className,
  );
}
