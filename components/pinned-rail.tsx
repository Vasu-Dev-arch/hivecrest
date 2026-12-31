"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Choreography } from "@/components/choreography";

/* Keep in step with the `pinned` variant in globals.css. */
const PINNED_QUERY =
  "(min-width: 64rem) and (min-height: 43rem) and (prefers-reduced-motion: no-preference)";

type PinnedRailProps = {
  /** Number of cards in `children`, used by globals.css to size the scroll distance. */
  count: number;
  header: ReactNode;
  footer: ReactNode;
  /** `<li>` cards, each `w-(--rail-card)` wide. */
  children: ReactNode;
};

/**
 * A row of cards that slides sideways. On large screens the section pins and follows
 * vertical scrolling. On small or short screens, or with reduced motion, it is an
 * ordinary swipeable row. Layout is in globals.css under `.rail`.
 */
export function PinnedRail({ count, header, footer, children }: PinnedRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLUListElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const stage = stageRef.current;
    const cards = cardsRef.current;
    const progressBar = progressRef.current;
    if (!rail || !stage || !cards || !progressBar) return;

    const pinned = window.matchMedia(PINNED_QUERY);
    let frame = 0;

    /** How far the page scrolls while pinned, and how far the cards move meanwhile. */
    const measure = () => ({
      distance: Math.max(1, rail.offsetHeight - stage.offsetHeight),
      travel: Math.max(0, cards.offsetWidth - rail.clientWidth),
    });

    const update = () => {
      frame = 0;
      let progress: number;

      if (pinned.matches) {
        const { distance, travel } = measure();
        const scrolled =
          stage.getBoundingClientRect().top - rail.getBoundingClientRect().top;
        progress = Math.min(1, Math.max(0, scrolled / distance));
        cards.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;
      } else {
        const range = cards.scrollWidth - cards.clientWidth;
        progress = range > 0 ? cards.scrollLeft / range : 0;
        cards.style.transform = "";
      }

      progressBar.style.transform = `scaleX(${progress})`;
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    // The browser can't scroll a pinned card into view for keyboard users, so do it here.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      const card = target.closest("li");
      if (!card || !pinned.matches || !target.matches(":focus-visible")) return;

      const { distance, travel } = measure();
      if (travel === 0) return;
      const centred =
        card.offsetLeft + card.offsetWidth / 2 - rail.clientWidth / 2;
      const progress = Math.min(1, Math.max(0, centred / travel));
      const pinnedAt =
        window.scrollY +
        rail.getBoundingClientRect().top -
        parseFloat(getComputedStyle(stage).top);
      window.scrollTo({
        top: pinnedAt + progress * distance,
        behavior: "instant",
      });
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    pinned.addEventListener("change", schedule);
    cards.addEventListener("scroll", schedule, { passive: true });
    cards.addEventListener("focusin", onFocusIn);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      pinned.removeEventListener("change", schedule);
      cards.removeEventListener("scroll", schedule);
      cards.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return (
    <div
      ref={railRef}
      className="rail"
      style={{ "--rail-count": count } as CSSProperties}
    >
      <div ref={stageRef} className="rail-stage">
        {header}
        <Choreography delay={120} className="mt-10 pinned:mt-8">
          <ul ref={cardsRef} className="rail-cards">
            {children}
          </ul>
        </Choreography>
        <div className="wrap mt-6">
          <div aria-hidden className="h-0.5 bg-line">
            <div
              ref={progressRef}
              className="h-full origin-left scale-x-0 bg-foreground"
            />
          </div>
          {footer}
        </div>
      </div>
    </div>
  );
}
