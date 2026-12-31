"use client";

import { ArrowRight, Check, ChevronDown, LayoutGrid, Rows3 } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import type { ProductModule } from "@/content/products";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

const copy = ui.product;
const DESKTOP = "(min-width: 64rem)";
/** Keep in step with the accordion transition in globals.css. */
const SETTLE_MS = 260;

type Jump = { index: number; from: "hash" | "tab" };

/**
 * Key Modules & Capabilities. From `lg` it is a two-pane set of vertical tabs; below
 * that the same tabs lay out as an accordion with one panel open. "Show all modules"
 * swaps both for the full list. The layouts are CSS, under `.explorer` in globals.css.
 */
export function ModuleExplorer({
  modules,
  label,
}: {
  modules: readonly ProductModule[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const [view, setView] = useState<"explore" | "all">("explore");
  const [jump, setJump] = useState<Jump>();
  const [seenHash, setSeenHash] = useState("");
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => "");
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  // A link to `#modules-<slug>` opens that module, on load or later.
  if (hash !== seenHash) {
    setSeenHash(hash);
    const index = modules.findIndex(({ slug }) => hash === `#${panelId(slug)}`);
    if (index >= 0) {
      setActive(index);
      setView("explore");
      setJump({ index, from: "hash" });
    }
  }

  // Once the panels have settled, bring the chosen module under the sticky bar.
  useEffect(() => {
    if (!jump) return;
    const timer = setTimeout(() => {
      const tab = tabRefs.current[jump.index];
      const isDesktop = window.matchMedia(DESKTOP).matches;
      if (jump.from === "hash") {
        (isDesktop ? rootRef.current : tab)?.scrollIntoView({ block: "start" });
      } else if (tab && !isDesktop && tab.getBoundingClientRect().top < 72) {
        tab.scrollIntoView({ block: "start" });
      }
    }, SETTLE_MS);
    return () => clearTimeout(timer);
  }, [jump]);

  function select(index: number) {
    setActive(index);
    setJump({ index, from: "tab" });
    // Keeps the address shareable without adding a history entry per module.
    const nextHash = `#${panelId(modules[index].slug)}`;
    window.history.replaceState(null, "", nextHash);
    setSeenHash(nextHash);
  }

  function onKeyDown(event: KeyboardEvent) {
    const last = modules.length - 1;
    const keys: Record<string, number | undefined> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  }

  const isExploring = view === "explore";
  const ToggleIcon = isExploring ? LayoutGrid : Rows3;

  return (
    <div
      ref={rootRef}
      className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
    >
      {/* Without a script every module is already listed, so there is nothing to toggle. */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 [@media(scripting:none)]:hidden print:hidden">
        <p className="text-base text-muted">{ui.moduleCount(modules.length)}</p>
        <button
          type="button"
          aria-pressed={!isExploring}
          onClick={() => setView(isExploring ? "all" : "explore")}
          className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-md border border-line bg-white px-4 text-[0.9375rem] font-semibold transition-colors hover:border-foreground"
        >
          <ToggleIcon aria-hidden className="size-4 text-accent" />
          {isExploring ? copy.showAll : copy.showExplorer}
        </button>
      </div>

      <div className="explorer" data-view={view}>
        <div
          role="tablist"
          aria-label={label}
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="explorer-tabs lg:border-l lg:border-line"
        >
          {modules.map((module, index) => {
            const isActive = index === active;
            return (
              <button
                key={module.slug}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={isActive}
                aria-controls={panelId(module.slug)}
                tabIndex={isActive ? 0 : -1}
                onClick={() => select(index)}
                style={{ order: index * 2 }}
                className={cx(
                  "group relative flex min-h-14 w-full cursor-pointer scroll-mt-(--header-h) items-center gap-4 py-3 pr-1 text-left transition-colors -outline-offset-2 lg:min-h-12 lg:py-2.5 lg:pr-3 lg:pl-5",
                  "before:absolute before:inset-y-0 before:-left-px before:hidden before:w-0.5 before:origin-top before:scale-y-0 before:bg-gold before:transition-transform before:duration-300 before:ease-settle aria-selected:before:scale-y-100 lg:before:block",
                  isActive
                    ? "text-foreground"
                    : "text-foreground lg:text-muted lg:hover:text-foreground",
                )}
              >
                <span className="w-7 shrink-0 text-sm font-semibold text-accent tabular-nums">
                  {module.n}
                </span>
                <span className="flex-1 leading-snug font-semibold">
                  {module.name}
                </span>
                <ChevronDown
                  aria-hidden
                  className={cx(
                    "size-5 shrink-0 text-muted transition-transform lg:hidden",
                    isActive && "rotate-180",
                  )}
                />
                <ArrowRight
                  aria-hidden
                  className={cx(
                    "hidden size-4 shrink-0 text-accent transition-[opacity,translate] duration-300 lg:block",
                    isActive ? "opacity-100" : "-translate-x-2 opacity-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        {modules.map((module, index) => {
          const isActive = index === active;
          return (
            <div
              key={module.slug}
              id={panelId(module.slug)}
              role={isExploring ? "tabpanel" : "group"}
              aria-labelledby={
                isExploring
                  ? `${baseId}-tab-${index}`
                  : `${baseId}-name-${index}`
              }
              data-active={isActive ? "" : undefined}
              style={{ order: index * 2 + 1 }}
              className="explorer-panel scroll-mt-[calc(var(--header-h)+1.5rem)]"
            >
              <div className="explorer-clip">
                <div
                  className={
                    isExploring
                      ? "pr-1 pb-6 pl-11 lg:on-dark lg:relative lg:h-full lg:overflow-hidden lg:rounded-2xl lg:bg-obsidian-900 lg:p-10"
                      : "h-full rounded-xl border border-line bg-white p-6 lg:p-8"
                  }
                >
                  {isExploring && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-3 -bottom-12 hidden text-[13rem] leading-none font-semibold text-white/4 font-stretch-[120%] lg:block"
                    >
                      {module.n}
                    </span>
                  )}
                  <div className="explorer-head">
                    <p className="text-sm font-semibold text-accent tabular-nums">
                      {isExploring
                        ? copy.moduleOf(module.n, modules.length)
                        : module.n}
                    </p>
                    <h3
                      id={`${baseId}-name-${index}`}
                      className="type-h3 mt-3 mb-6"
                    >
                      {module.name}
                    </h3>
                  </div>
                  <ul className="relative grid gap-3 text-base">
                    {module.bullets.map((bullet, bulletIndex) => (
                      <li
                        key={bullet}
                        className={cx(
                          "flex gap-3",
                          isExploring && isActive && "motion-safe:animate-rise",
                        )}
                        style={
                          isExploring
                            ? { animationDelay: `${80 + bulletIndex * 55}ms` }
                            : undefined
                        }
                      >
                        <Check
                          aria-hidden
                          className="mt-1.25 size-4 shrink-0 text-accent"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function panelId(slug: string) {
  return `modules-${slug}`;
}

function subscribeToHash(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

function readHash() {
  return window.location.hash;
}
