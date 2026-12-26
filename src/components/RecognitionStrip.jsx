import Image from "next/image";
import { brandAssets } from "@/data/brandAssets";

export default function RecognitionStrip() {
  return (
    <section
      aria-label="Official Recognition"
      className="border-t border-line bg-canvas py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-6 sm:gap-20 lg:gap-28">
        <div className="group flex flex-col items-center gap-3 text-center transition-transform duration-300 ease-out hover:-translate-y-1.5">
          <Image
            src={brandAssets.dpiit.src}
            alt={brandAssets.dpiit.alt}
            width={brandAssets.dpiit.width}
            height={brandAssets.dpiit.height}
            className="h-16 sm:h-24 md:h-32 w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-105"
          />
          <span className="text-xs sm:text-sm font-medium text-body transition-colors duration-300 group-hover:text-ink">
            DPIIT &ndash; Recognised Startup
          </span>
        </div>

        <div className="group flex flex-col items-center gap-3 text-center transition-transform duration-300 ease-out hover:-translate-y-1.5">
          <Image
            src={brandAssets.itnt.src}
            alt={brandAssets.itnt.alt}
            width={brandAssets.itnt.width}
            height={brandAssets.itnt.height}
            className="h-16 sm:h-24 md:h-32 w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-105"
          />
          <span className="text-xs sm:text-sm font-medium text-body transition-colors duration-300 group-hover:text-ink">
            Incubated at iTNT Hub
          </span>
        </div>
      </div>
    </section>
  );
}
