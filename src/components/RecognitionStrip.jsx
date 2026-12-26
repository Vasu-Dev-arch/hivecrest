import Image from "next/image";
import { brandAssets } from "@/data/brandAssets";

export default function RecognitionStrip() {
  return (
    <section
      aria-label="Official Recognition"
      className="border-t border-line bg-canvas py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-16 lg:gap-24">
        <div className="flex flex-col items-center gap-2.5 text-center">
          <Image
            src={brandAssets.dpiit.src}
            alt={brandAssets.dpiit.alt}
            width={brandAssets.dpiit.width}
            height={brandAssets.dpiit.height}
            className="h-14 md:h-16 w-auto object-contain"
          />
          <span className="text-xs font-medium text-body">
            DPIIT &ndash; Recognised Startup
          </span>
        </div>

        <div className="flex flex-col items-center gap-2.5 text-center">
          <Image
            src={brandAssets.itnt.src}
            alt={brandAssets.itnt.alt}
            width={brandAssets.itnt.width}
            height={brandAssets.itnt.height}
            className="h-14 md:h-16 w-auto object-contain"
          />
          <span className="text-xs font-medium text-body">
            Incubated at iTNT Hub
          </span>
        </div>
      </div>
    </section>
  );
}
