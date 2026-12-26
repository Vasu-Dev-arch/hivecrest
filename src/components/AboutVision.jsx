import { visionMission } from "@/data/siteContent";
import Rise from "@/components/Rise";

export default function AboutVision() {
  return (
    <section
      id="about"
      className="relative z-10 -mt-6 rounded-t-[24px] overflow-x-clip bg-obsidian text-white py-16 lg:py-20 scroll-mt-[72px]"
    >
      <span id="vision" className="sr-only" />
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
        {/* Left Column: Minimal Vision Block */}
        <div className="lg:col-span-5">
          <Rise>
            <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
              Vision &amp; Mission
            </h2>
            <p className="mt-5 text-[18px] sm:text-[19px] leading-relaxed font-normal text-white/85 max-w-[38ch]">
              {visionMission.vision}
            </p>
          </Rise>
        </div>

        {/* Right Column: Minimal 5-Pillar Hairline List */}
        <div className="lg:col-span-7">
          <div className="border-t border-white/10 divide-y divide-white/10">
            {visionMission.mission.map((pillar) => (
              <div
                key={pillar.number}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-x-4 gap-y-1 items-baseline"
              >
                <span className="sm:col-span-1 font-mono text-xs text-gold-bright tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="sm:col-span-4 text-sm font-medium text-white leading-snug">
                  {pillar.title}
                </h3>
                <p className="sm:col-span-7 text-sm leading-6 text-white/65">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
