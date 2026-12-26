import Image from "next/image";
import { brandAssets } from "@/data/brandAssets";
import { founderMessage } from "@/data/siteContent";
import Rise from "@/components/Rise";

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

  return (
    <section
      id="founder"
      className="bg-canvas py-20 lg:py-28 scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-start">
        {/* Left Column: Heading, Portrait & Attribution */}
        <div className="lg:col-span-4">
          <Rise>
            <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
              Founder&apos;s Desk
            </h2>
          </Rise>

          <div className="mt-6 overflow-hidden rounded-[12px] border border-line bg-stone aspect-square">
            {portrait ? (
              <Image
                src={portrait.src}
                alt={founderMessage.name}
                width={portrait.width}
                height={portrait.height}
                sizes="(min-width: 1024px) 360px, 100vw"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-stone">
                <span className="font-display text-3xl font-semibold text-ink">
                  {initials}
                </span>
              </div>
            )}
          </div>

          <div className="mt-5">
            <p className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
              {founderMessage.name}
            </p>
            <p className="mt-0.5 text-sm text-body">{founderMessage.role}</p>
          </div>
        </div>

        {/* Right Column: Direct Editorial Quote & Letter */}
        <div className="lg:col-start-6 lg:col-span-7 lg:pt-14">
          <blockquote className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.025em] leading-[1.22] text-ink">
            {founderMessage.quote}
          </blockquote>

          <div className="mt-7 space-y-4 text-[17px] leading-7 font-normal text-body max-w-[65ch]">
            {founderMessage.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
