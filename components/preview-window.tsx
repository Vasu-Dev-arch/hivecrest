"use client";

import { Pause, Play } from "lucide-react";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

type PreviewWindowProps = {
  slides: readonly {
    id: string;
    /** Name on the browser tab. */
    tab: string;
    icon: ReactNode;
    /** The page itself: a screenshot or a drawn screen. */
    screen: ReactNode;
  }[];
  className?: string;
};

/**
 * A browser window that moves through its tabs, then starts again. The line under the
 * open tab is the timer: when its animation ends, the next page slides in. Without
 * motion there is no animation, so the pages change only when a tab is pressed.
 */
export function PreviewWindow({ slides, className }: PreviewWindowProps) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isHydrated = useIsHydrated();

  const showNext = () => setActive((index) => (index + 1) % slides.length);
  const PauseIcon = isPaused ? Play : Pause;

  return (
    <div
      role="group"
      aria-label={ui.previewWindow.label}
      className={cx(
        "on-dark @container overflow-hidden rounded-xl bg-obsidian-900 shadow-[0_40px_80px_-40px_rgb(17_17_19/0.6)] ring-1 ring-white/10",
        className,
      )}
    >
      <div className="flex h-10 items-stretch bg-obsidian-700 pr-1.5 pl-1.5 @md:pl-4">
        <span aria-hidden className="mr-4 hidden items-center gap-1.5 @md:flex">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </span>

        {slides.map(({ id, tab, icon }, index) => {
          const isActive = index === active;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(index)}
              className={cx(
                "relative mt-1.5 flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-t-md px-2 text-xs font-medium transition-colors -outline-offset-2",
                isActive
                  ? "bg-obsidian-900 text-foreground"
                  : "text-muted hover:text-foreground",
              )}
            >
              {icon}
              <span className="truncate">{tab}</span>
              {/* Waits for hydration, so the end of the animation is never missed. */}
              {isActive && isHydrated && (
                <span
                  aria-hidden
                  onAnimationEnd={showNext}
                  style={{ animationPlayState: isPaused ? "paused" : "running" }}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent motion-safe:animate-fill"
                />
              )}
            </button>
          );
        })}

        <button
          type="button"
          aria-label={isPaused ? ui.previewWindow.play : ui.previewWindow.pause}
          onClick={() => setIsPaused(!isPaused)}
          className="ml-1.5 grid size-8 shrink-0 cursor-pointer place-items-center self-center rounded-md text-muted transition-colors hover:text-foreground motion-reduce:hidden"
        >
          <PauseIcon aria-hidden className="size-3.5" />
        </button>
      </div>

      {/* The font size follows the window's width, so a screen sized in `em` scales like
          a picture: 56em by 31.5em, or 42em by 31.5em in a narrow window. */}
      <div className="relative aspect-4/3 overflow-hidden text-[length:calc(100cqw/42)] @md:aspect-video @md:text-[length:calc(100cqw/56)]">
        {slides.map(({ id, screen }, index) => (
          <div
            key={id}
            className={cx(
              "absolute inset-0 transition-[translate,visibility] duration-700 ease-settle",
              index < active && "invisible -translate-x-full",
              index > active && "invisible translate-x-full",
            )}
          >
            {screen}
          </div>
        ))}
      </div>
    </div>
  );
}

const subscribeToNothing = () => () => {};

function useIsHydrated() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}
