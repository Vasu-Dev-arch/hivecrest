"use client";

const BARS = [
  8, 14, 22, 12, 30, 18, 36, 24, 16, 28, 40, 22, 12, 26, 34, 18, 10, 24, 38,
  28, 14, 20, 32, 16, 10, 22, 30, 18, 12, 8,
];

function Node({ index, title, on, onSelect, className = "" }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onSelect(index, "click")}
      onMouseEnter={() => onSelect(index, "hover")}
      onFocus={() => onSelect(index, "focus")}
      className={`relative flex min-h-14 w-full min-w-0 items-center gap-3 border px-3.5 py-3 sm:px-4 text-left transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright ${
        on
          ? "z-10 border-gold-bright bg-raised text-white"
          : "border-white/10 text-white/70 hover:text-white/90"
      } ${className}`}
    >
      <span className="font-mono text-xs text-gold-bright shrink-0 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="text-sm font-medium leading-snug break-words">{title}</span>
    </button>
  );
}

export default function ModuleMap({ slug, modules, active, onSelect }) {
  if (slug === "fleet-management") {
    return (
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-4 bottom-4 hidden sm:block w-px -translate-x-1/2 bg-gold-bright/30"
        />
        <div className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
          {modules.map((m, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div
                key={m.title}
                className={`relative sm:after:content-[''] sm:after:absolute sm:after:top-1/2 sm:after:h-px sm:after:w-5 sm:after:-translate-y-1/2 sm:after:bg-gold-bright/30 sm:after:pointer-events-none ${
                  isLeft ? "sm:after:left-full" : "sm:after:right-full"
                }`}
              >
                <Node
                  index={i}
                  title={m.title}
                  on={active === i}
                  onSelect={onSelect}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (slug === "service-desk") {
    return (
      <div>
        <div
          aria-hidden="true"
          className="mb-5 flex h-12 items-end gap-[3px] sm:gap-1 px-1"
        >
          {BARS.map((height, i) => (
            <span
              key={i}
              style={{ height: `${height}px` }}
              className="flex-1 rounded-full bg-gold-bright/40"
            />
          ))}
        </div>
        <div className="space-y-px">
          {modules.map((m, i) => (
            <Node
              key={m.title}
              index={i}
              title={m.title}
              on={active === i}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 pl-px pt-px">
      {modules.map((m, i) => (
        <div key={m.title} className="-ml-px -mt-px">
          <Node
            index={i}
            title={m.title}
            on={active === i}
            onSelect={onSelect}
            className="min-h-14 sm:min-h-20"
          />
        </div>
      ))}
    </div>
  );
}
