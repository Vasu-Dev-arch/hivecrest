import Image from "next/image";
import Link from "next/link";
import logo from "@/public/assets/logo.png";
import { routes } from "@/lib/routes";

/** Symbol plus text wordmark. The image fills its frame, so plain centring aligns them. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href={routes.home}
      onClick={onClick}
      className="flex h-12 items-center gap-2.5 text-[1.3125rem] font-semibold tracking-[-0.01em] font-stretch-[118%] max-[22.5rem]:gap-2 max-[22.5rem]:text-[1.0625rem] lg:gap-3 lg:text-2xl"
    >
      <Image
        src={logo}
        alt=""
        sizes="40px"
        loading="eager"
        className="size-8 max-[22.5rem]:size-7 lg:size-10"
      />
      Hivecrest
    </Link>
  );
}
