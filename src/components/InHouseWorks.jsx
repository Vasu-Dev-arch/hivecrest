import { platforms } from "@/data/platforms";
import Rise from "@/components/Rise";
import PlatformChapter from "@/components/PlatformChapter";

export default function InHouseWorks() {
  return (
    <section
      id="works"
      className="bg-canvas scroll-mt-[72px] pt-16 pb-8 lg:pt-20"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8">
        <Rise className="pb-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
            In-House Products
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-ink">
            Hivecrest In-House Works
          </h2>
        </Rise>

        <div>
          {platforms.map((p) => (
            <PlatformChapter key={p.slug} platform={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
