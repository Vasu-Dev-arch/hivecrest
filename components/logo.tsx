import Image from "next/image";
import Link from "next/link";
import { cx } from "@/lib/cx";
import { routes } from "@/lib/routes";
import logo from "@/public/assets/logo.png";

type LogoProps = {
  onClick?: () => void;
  /** Where there is always room, keep the name on two lines instead of three. */
  wide?: boolean;
};

/**
 * Symbol plus the full legal name, "Hivecrest Technologies Private Limited". The
 * lockup is laid out in globals.css under `.lockup`.
 */
export function Logo({ onClick, wide = false }: LogoProps) {
  return (
    <Link
      href={routes.home}
      onClick={onClick}
      className="@container flex h-12 min-w-0 flex-1 items-center gap-2.5 max-[22.5rem]:gap-2 lg:flex-none lg:gap-3 lg:[container-type:normal]"
    >
      <Image
        src={logo}
        alt=""
        sizes="40px"
        loading="eager"
        className="size-8 shrink-0 max-[22.5rem]:size-7 lg:size-10"
      />
      <span className={cx("lockup", wide && "lockup-wide")}>
        <span className="lockup-name">
          Hivecrest <span className="lockup-tech">Technologies</span>
        </span>{" "}
        <span className="lockup-legal">Private Limited</span>
      </span>
    </Link>
  );
}
