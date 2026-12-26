import Link from "next/link";
import Navbar from "@/components/Navbar";
import { SiteFooter } from "@/components/ContactFooter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main className="bg-canvas py-24 pb-28 lg:py-32 lg:pb-36">
        <div className="mx-auto max-w-[1216px] px-5 md:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
            404
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-ink">
            Page not found
          </h1>
          <p className="mt-4 mx-auto max-w-[46ch] text-base leading-7 text-body">
            The page you requested could not be found.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md bg-obsidian hover:bg-gold active:bg-gold px-5 py-3 min-h-[46px] text-sm font-medium text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
