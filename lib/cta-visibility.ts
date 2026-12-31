import { useSyncExternalStore } from "react";

/*
 * One filled button per viewport: page-level calls to action report whether they
 * are on screen, and the header button turns into an outline while one is.
 */

const HEADER_HEIGHT = 72;
const HALF_VISIBLE = 0.5;

const visible = new Set<Element>();
const listeners = new Set<() => void>();
let observer: IntersectionObserver | undefined;

function setVisible(element: Element, isVisible: boolean) {
  if (visible.has(element) === isVisible) return;
  if (isVisible) visible.add(element);
  else visible.delete(element);
  listeners.forEach((notify) => notify());
}

/** Starts tracking a call to action. Returns the cleanup function. */
export function trackCta(element: Element) {
  // Measure once up front so the header doesn't flicker before the observer fires.
  const box = element.getBoundingClientRect();
  const middle = (box.top + box.bottom) / 2;
  setVisible(
    element,
    box.height > 0 && middle > HEADER_HEIGHT && middle < window.innerHeight,
  );

  observer ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) =>
        setVisible(entry.target, entry.intersectionRatio >= HALF_VISIBLE),
      ),
    {
      rootMargin: `-${HEADER_HEIGHT}px 0px 0px 0px`,
      threshold: HALF_VISIBLE,
    },
  );
  observer.observe(element);

  return () => {
    observer?.unobserve(element);
    setVisible(element, false);
  };
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

/** True while a page-level call to action is on screen (and during prerendering). */
export function useCtaInView() {
  return useSyncExternalStore(
    subscribe,
    () => visible.size > 0,
    () => true,
  );
}
