import Image from "next/image";
import { useId } from "react";
import { Choreography } from "@/components/choreography";
import { company } from "@/content/company";
import dpiit from "@/public/assets/DPIIT.png";
import itnt from "@/public/assets/itnt.png";
import logo from "@/public/assets/logo.png";

const [dpiitCredential, itntCredential] = company.credentials;

const recognitions = [
  { image: dpiit, credential: dpiitCredential, className: "h-14" },
  { image: itnt, credential: itntCredential, className: "h-20" },
];

/** Who Hivecrest is, with its emblem and recognitions. Opens the About page. */
export function CompanyIntro({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const headingId = useId();
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section
      aria-labelledby={headingId}
      className="bg-canvas py-16 lg:py-28"
    >
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Choreography
          variant="slide-left"
          className="relative mx-auto grid aspect-square w-full max-w-72 place-items-center lg:col-span-5 lg:max-w-96"
        >
          <svg
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden
            className="absolute inset-0 size-full"
          >
            <circle cx="200" cy="200" r="198" className="stroke-line" />
            <circle
              cx="200"
              cy="200"
              r="176"
              strokeOpacity="0.5"
              strokeDasharray="4 7"
              className="stroke-gold"
            />
          </svg>
          <Image
            src={logo}
            alt=""
            sizes="(min-width: 64rem) 18rem, 14rem"
            className="relative w-3/4"
          />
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
              {company.about.sentences.join(" ")}
            </p>
          </Choreography>
          <Choreography variant="aperture" delay={160}>
            <ul className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8">
              {recognitions.map(({ image, credential, className }) => (
                <li key={credential} className="flex flex-col gap-4">
                  <span className="flex h-20 items-center">
                    <Image src={image} alt="" className={`${className} w-auto`} />
                  </span>
                  <span className="text-base font-medium">{credential}</span>
                </li>
              ))}
            </ul>
          </Choreography>
        </div>
      </div>
    </section>
  );
}
