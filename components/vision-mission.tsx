import { useId } from "react";
import { Choreography } from "@/components/choreography";
import { company } from "@/content/company";

/** Dark band. Vision and Mission stay two separate blocks with their own headings. */
export function VisionMission() {
  const { vision, mission } = company;
  const visionId = useId();
  const missionId = useId();

  return (
    <div className="on-dark bg-obsidian-900 py-16 lg:py-28">
      <div className="wrap">
        <section
          aria-labelledby={visionId}
          className="grid gap-6 lg:grid-cols-12 lg:gap-12"
        >
          <Choreography variant="slide-left" className="lg:col-span-4">
            <h2 id={visionId} className="type-h2">
              {vision.heading}
            </h2>
          </Choreography>
          <Choreography delay={110} className="lg:col-span-8">
            <p className="type-statement">{vision.text}</p>
          </Choreography>
        </section>

        <Choreography
          variant="shutter-x"
          className="brass-rule my-14 lg:my-20"
        />

        <section
          aria-labelledby={missionId}
          className="grid gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <Choreography
              variant="slide-left"
              className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]"
            >
              <h2 id={missionId} className="type-h2">
                {mission.heading}
              </h2>
            </Choreography>
          </div>
          <ol className="divide-y divide-line lg:col-span-8">
            {mission.points.map((point, index) => (
              <li key={point} className="py-6 first:pt-0 last:pb-0 lg:py-7">
                <Choreography
                  delay={index * 75}
                  className="flex items-baseline gap-6 lg:gap-10"
                >
                  <span
                    aria-hidden
                    className="text-base font-semibold text-accent tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{point}</p>
                </Choreography>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
