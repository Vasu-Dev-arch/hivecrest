// Small static architectural signature of each ModuleMap. Mark count = real module count.
const BARS = [
  10, 18, 30, 16, 44, 26, 52, 34, 22, 40,
  60, 32, 18, 38, 48, 24, 14, 34, 54, 40,
  20, 28, 46, 22, 14, 30, 42, 26, 16, 10,
];

const mark =
  "bg-gold-bright/70 transition-colors duration-300 group-hover:bg-gold-bright";

export default function PlatformMotif({ slug, count }) {
  const items = Array.from({ length: count }, (_, i) => i);

  // Fleet Management: central bus with branches
  if (slug === "fleet-management") {
    const rows = Math.ceil(count / 2);
    return (
      <div
        className="relative grid h-full grid-cols-2 gap-x-8"
        style={{ gridTemplateRows: `repeat(${rows}, 1fr)` }}
      >
        <span className="absolute inset-y-0 left-1/2 w-px bg-gold-bright/30" />
        {items.map((i) => (
          <span key={i} className="relative flex items-center">
            <span className={`h-2 w-full rounded-sm ${mark}`} />
            <span
              className={`absolute top-1/2 h-px w-4 bg-gold-bright/30 ${
                i % 2 === 0 ? "left-full" : "right-full"
              }`}
            />
          </span>
        ))}
      </div>
    );
  }

  // Service Desk: signal waveform above stacked channels
  if (slug === "service-desk") {
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex h-[56px] items-center gap-[3px]">
          {BARS.map((h, i) => (
            <span
              key={i}
              style={{ height: h }}
              className={`flex-1 rounded-full ${mark}`}
            />
          ))}
        </div>
        <div className="flex gap-1.5">
          {items.map((i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-sm ${mark}`} />
          ))}
        </div>
      </div>
    );
  }

  // HIMS: 5x2 ward-plan matrix
  return (
    <div className="grid h-full grid-cols-5 grid-rows-2 gap-1.5">
      {items.map((i) => (
        <span
          key={i}
          className="rounded-sm border border-gold-bright/70 transition-colors duration-300 group-hover:bg-gold-bright/25"
        />
      ))}
    </div>
  );
}
