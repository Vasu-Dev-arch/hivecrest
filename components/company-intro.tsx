import Image from "next/image";
import { useId } from "react";
import { Choreography } from "@/components/choreography";
import { LogoOrbit } from "@/components/logo-orbit";
import { LogoRings } from "@/components/logo-rings";
import { company } from "@/content/company";
import { homeAbout } from "@/content/home";
import dpiit from "@/public/assets/DPIIT.png";
import itnt from "@/public/assets/itnt.png";

const [dpiitCredential, itntCredential] = company.credentials;

const recognitions = [
  { image: dpiit, credential: dpiitCredential, className: "h-14" },
  { image: itnt, credential: itntCredential, className: "h-20" },
];

/** Who Hivecrest is, with its emblem and recognitions. Opens the About page. */
export function CompanyIntro({
  headingLevel = 2,
  condensed = false,
}: {
  headingLevel?: 1 | 2;
  /** The Home version: a quieter emblem, and no repeat of the hero's tagline. */
  condensed?: boolean;
}) {
  const headingId = useId();
  const Emblem = condensed ? LogoRings : LogoOrbit;
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section
      aria-labelledby={headingId}
      className="overflow-x-clip bg-canvas py-16 lg:py-28"
    >
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Choreography variant="aperture" className="lg:col-span-5">
          <Emblem className="mx-auto w-full max-w-72 lg:max-w-104" />
        </Choreography>

        <div className="lg:col-span-7">
          <Choreography>
            <Heading id={headingId} className="type-h2">
              {company.about.heading}
            </Heading>
            <div aria-hidden className="brass-rule mt-5 w-24" />
          </Choreography>
          <Choreography delay={90}>
            <p className="mt-7 max-w-[60ch] text-muted">
              {condensed ? homeAbout : company.about.sentences.join(" ")}
            </p>
          </Choreography>
          <Choreography
            as="ul"
            variant="cascade"
            delay={160}
            className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8"
          >
            {recognitions.map(({ image, credential, className }) => (
              <li key={credential} className="flex flex-col gap-4">
                <span className="flex h-20 items-center">
                  <Image src={image} alt="" className={`${className} w-auto`} />
                </span>
                <span className="text-base font-medium">{credential}</span>
              </li>
            ))}
          </Choreography>
        </div>
      </div>
    </section>
  );
}
