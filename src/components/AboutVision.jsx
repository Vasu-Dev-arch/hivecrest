import { companyInfo, visionMission } from "@/data/siteContent";
import Rise from "@/components/Rise";

export default function AboutVision() {
  return (
    <section
      id="about"
      className="bg-obsidian text-white py-20 lg:py-28 scroll-mt-[72px]"
    >
      <div
        id="vision"
        className="mx-auto max-w-[1216px] px-5 md:px-8 scroll-mt-[72px]"
      >
        {/* Vision Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8">
          <Rise className="lg:col-span-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-bright">
              Vision &amp; Mission
            </p>
            <h2 className="mt-5 font-display text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.12] text-white">
              {visionMission.vision}
            </h2>
            <p className="mt-6 text-base leading-7 text-white/70 max-w-[65ch]">
              {companyInfo.about}
            </p>
          </Rise>
        </div>

        {/* 5 Mission Pillars (exact verbatim siteContent.js copy) */}
        <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-5 md:divide-x divide-white/10">
          {visionMission.mission.map((pillar) => (
            <div
              key={pillar.number}
              className="py-6 first:pt-0 md:py-0 md:px-5 md:first:pl-0 md:last:pr-0"
            >
              <p className="font-mono text-xs text-gold-bright tabular-nums">
                {pillar.number}
              </p>
              <h3 className="mt-3 font-display text-base font-semibold text-white leading-snug">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
