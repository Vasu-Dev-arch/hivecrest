import { Choreography } from "@/components/choreography";
import {
  FounderPortrait,
  FounderSignature,
} from "@/components/founder-profile";
import { founder } from "@/content/company";

/** The full message on the About page. */
export function FounderMessage() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-message-heading"
      className="scroll-mt-(--header-h) bg-canvas py-16 lg:py-28"
    >
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Choreography
            variant="slide-left"
            className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]"
          >
            <FounderPortrait className="size-48 lg:h-auto lg:w-full lg:max-w-80" />
          </Choreography>
        </div>

        <div className="lg:col-span-8">
          <Choreography>
            <h2 id="founder-message-heading" className="type-h2">
              {founder.heading}
            </h2>
            <div aria-hidden className="brass-rule mt-5 w-24" />
          </Choreography>
          <Choreography variant="mask-quote" delay={90}>
            <blockquote className="type-statement mt-8 text-accent">
              {founder.quote}
            </blockquote>
          </Choreography>
          <Choreography delay={150}>
            <div className="mt-8 grid max-w-[66ch] gap-5 text-muted">
              {founder.message.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-10 border-t border-line pt-7">
              <FounderSignature />
            </div>
          </Choreography>
        </div>
      </div>
    </section>
  );
}
