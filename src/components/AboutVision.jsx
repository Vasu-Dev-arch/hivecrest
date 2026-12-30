"use client";

import { visionMission } from "@/data/siteContent";
import {
  KineticHeading,
  ScrollLitText,
  SectionReveal,
  StaggerBlock,
} from "@/components/MotionFlow";

export default function AboutVision() {
  return (
    <section
      id="about"
      className="relative z-10 -mt-6 rounded-t-[20px] lg:rounded-t-[24px] overflow-hidden bg-obsidian text-white py-16 lg:py-24 scroll-mt-[72px]"
    >
      <span id="vision" className="sr-only" />
      <SectionReveal>
        <div className="relative z-10 mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-start">
          {/* Left Column: Vision */}
          <div className="lg:col-span-5">
            <KineticHeading
              as="h2"
              className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white"
            >
              Vision
            </KineticHeading>
            <ScrollLitText
              text={visionMission.vision}
              baseOpacity={0.28}
              className="mt-4 sm:mt-5 text-[17px] sm:text-[19px] leading-7 sm:leading-relaxed font-normal text-white max-w-[38ch]"
            />
          </div>

          {/* Right Column: Mission */}
          <div className="lg:col-span-7">
            <KineticHeading
              as="h2"
              className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white"
            >
              Mission
            </KineticHeading>
            <div className="mt-6 border-t border-white/10 divide-y divide-white/10">
              {visionMission.mission.map((pillar, idx) => (
                <StaggerBlock
                  key={pillar.number}
                  delay={idx * 0.06}
                  y={18}
                  className="py-4 lg:py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-x-4 gap-y-1.5 sm:gap-y-1 items-baseline transition-colors duration-300 hover:bg-white/[0.02]"
                >
                  <div className="flex items-baseline gap-3 sm:contents">
                    <span className="sm:col-span-1 font-mono text-xs text-gold-bright tabular-nums shrink-0">
                      {pillar.number}
                    </span>
                    <h3 className="sm:col-span-4 text-sm font-medium text-white leading-snug">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm leading-6 text-white/65">
                    {pillar.description}
                  </p>
                </StaggerBlock>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
