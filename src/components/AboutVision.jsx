import { visionMission } from "@/data/siteContent";
import Rise from "@/components/Rise";

export default function AboutVision() {
  return (
    <section
      id="about"
      className="bg-obsidian text-white py-14 lg:py-20 scroll-mt-[72px]"
    >
      <span id="vision" className="sr-only" />
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
        {/* Left Column: Minimal Vision Block */}
        <div className="lg:col-span-5">
          <Rise>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-bright">
              Our Vision
            </p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white">
              Vision &amp; Mission
            </h2>
            <p className="mt-5 text-lg sm:text-[19px] leading-relaxed font-normal text-white/85 max-w-[38ch]">
              {visionMission.vision}
            </p>
          </Rise>
        </div>

        {/* Right Column: Minimal 5-Pillar Hairline List */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-bright mb-4">
            Our Mission
          </p>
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
