"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { brandAssets } from "@/data/brandAssets";
import { founderMessage } from "@/data/siteContent";
import {
  KineticHeading,
  ScrollLitText,
  SectionReveal,
  StaggerBlock,
} from "@/components/MotionFlow";

function getInitials(fullName) {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function FounderSection() {
  const portrait = brandAssets.founderPortrait;
  const initials = getInitials(founderMessage.name);
  const portraitRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const portraitY = useTransform(smooth, [0, 1], [30, -18]);
  const portraitScale = useTransform(smooth, [0, 0.35, 1], [0.92, 1, 1.02]);

  return (
    <section
      id="founder"
      className="relative bg-canvas py-16 lg:py-28 scroll-mt-[72px] overflow-x-clip"
    >
      <SectionReveal>
        <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8 lg:gap-y-10 items-start">
          {/* Left Column: Heading, Portrait & Attribution */}
          <div className="lg:col-span-4">
            <KineticHeading
              as="h2"
              className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink"
            >
              Founder&apos;s Desk
            </KineticHeading>

            <div ref={portraitRef} className="relative mt-6">
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { y: portraitY, scale: portraitScale }
                }
                className="will-change-transform"
              >
                {portrait ? (
                  <Image
                    src={portrait.src}
                    alt={founderMessage.name}
                    width={portrait.width}
                    height={portrait.height}
                    sizes="(min-width: 1024px) 340px, 280px"
                    className="block h-auto w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[340px]"
                  />
                ) : (
                  <div className="flex aspect-square max-w-[240px] sm:max-w-[280px] lg:max-w-[340px] items-center justify-center rounded-full bg-stone">
                    <span className="font-display text-3xl font-semibold text-ink">
                      {initials}
                    </span>
                  </div>
                )}
              </motion.div>
            </div>

            <StaggerBlock delay={0.12} y={14} className="mt-5">
              <p className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                {founderMessage.name}
              </p>
              <p className="mt-0.5 text-sm text-body">{founderMessage.role}</p>
            </StaggerBlock>
          </div>

          {/* Right Column: Direct Editorial Quote & Letter */}
          <div className="lg:col-start-6 lg:col-span-7 lg:pt-14">
            <blockquote className="font-display text-[22px] sm:text-2xl md:text-3xl font-semibold tracking-[-0.025em] leading-[1.25] lg:leading-[1.22] text-ink">
              <ScrollLitText text={founderMessage.quote} baseOpacity={0.22} />
            </blockquote>

            <div className="mt-6 lg:mt-7 space-y-4 text-[16px] lg:text-[17px] leading-7 font-normal text-body max-w-[65ch]">
              {founderMessage.paragraphs.map((paragraph, idx) => (
                <StaggerBlock key={paragraph.slice(0, 32)} delay={idx * 0.07} y={18}>
                  <p>{paragraph}</p>
                </StaggerBlock>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
