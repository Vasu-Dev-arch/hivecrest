import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Breadcrumb } from "@/components/breadcrumb";
import { CollaborationCatalog } from "@/components/collaboration-catalog";
import { ContactBand } from "@/components/contact-band";
import { KineticHeading } from "@/components/kinetic-heading";
import { SectionCurve } from "@/components/section-curve";
import { gjGlobal } from "@/content/gj-global";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: ui.collaborationsHeading,
  description: gjGlobal.intro[0],
};

export default function CollaborationsPage() {
  return (
    <>
      {/* Graphite throughout: gold is kept for what Hivecrest built in-house. */}
      <section
        aria-labelledby="collaborations-heading"
        style={{ "--accent": "var(--color-graphite-light)" } as CSSProperties}
        className="on-dark relative isolate overflow-hidden bg-obsidian-900 pt-8 pb-14 lg:pt-12 lg:pb-24"
      >
        <Strata />
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: ui.nav.home, href: routes.home },
              { label: ui.nav.collaborations },
            ]}
            className="motion-safe:animate-rise"
          />
          <p className="type-eyebrow mt-10 text-muted motion-safe:animate-rise lg:mt-16">
            {gjGlobal.eyebrow}
          </p>
          <KineticHeading
            id="collaborations-heading"
            text={gjGlobal.heading}
            delay={100}
            className="type-h1 mt-5 max-w-5xl"
          />
          <p className="mt-7 flex items-center gap-4 text-base font-medium motion-safe:animate-rise motion-safe:[animation-delay:420ms] lg:text-lg">
            <span aria-hidden className="h-px w-10 shrink-0 bg-graphite-light" />
            {ui.collaborationsSubtitle}
          </p>
          <div className="mt-7 grid max-w-[68ch] gap-4 text-muted motion-safe:animate-rise motion-safe:[animation-delay:520ms]">
            {gjGlobal.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <SectionCurve from="obsidian" to="ivory" shape="ridge" tone="graphite" />
      <CollaborationCatalog />
      <ContactBand interest={gjGlobal.slug} />
    </>
  );
}

/** Slow contour rings in the corner of the hero. */
function Strata() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 600"
      fill="none"
      className="pointer-events-none absolute -top-24 -right-48 -z-10 size-160 text-graphite-light"
    >
      {[130, 180, 230, 280].map((radius, index) => (
        <circle
          key={radius}
          cx="300"
          cy="300"
          r={radius}
          stroke="currentColor"
          strokeOpacity={0.3 - index * 0.06}
          strokeDasharray={index % 2 ? "3 9" : undefined}
          className="origin-center motion-safe:animate-orbit"
          style={{
            animationDuration: `${150 + index * 40}s`,
            animationDirection: index % 2 ? "reverse" : "normal",
          }}
        />
      ))}
    </svg>
  );
}
