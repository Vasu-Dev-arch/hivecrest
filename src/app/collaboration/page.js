import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  partnerDomains,
  partnerMeta,
  partnerProducts,
} from "@/data/partnerProducts";
import Navbar from "@/components/Navbar";
import PartnerCatalog from "@/components/PartnerCatalog";
import { SiteFooter } from "@/components/ContactFooter";
import Rise from "@/components/Rise";

export const metadata = {
  title: `${partnerMeta.sectionTitle} | Hivecrest Technologies`,
  description: partnerMeta.disclaimer,
};

export default function CollaborationPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        {/* Header Band */}
        <section className="bg-canvas pt-14 pb-14 lg:pt-20 lg:pb-16 border-b border-line">
          <div className="mx-auto max-w-[1216px] px-5 md:px-8">
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-xs uppercase tracking-[0.14em] text-body flex items-center gap-2"
            >
              <Link href="/" className="hover:text-ink transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-gold-text">Collaboration</span>
            </nav>

            <Rise>
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
                Development Collaboration
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold tracking-[-0.035em] leading-[1.03] text-ink max-w-4xl">
                {partnerMeta.sectionTitle}
              </h1>

              <p className="mt-5 text-lg leading-8 text-body max-w-[62ch]">
                Developed in collaboration with {partnerMeta.partnerName},
                presented separately from Hivecrest&apos;s in-house products.
              </p>

              <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-body">
                {partnerProducts.length} products &middot;{" "}
                {partnerDomains.length} domains
              </p>
            </Rise>
          </div>
        </section>

        {/* Catalog Band */}
        <section className="bg-canvas py-14 lg:py-20">
          <div className="mx-auto max-w-[1216px] px-5 md:px-8">
            <PartnerCatalog />
          </div>
        </section>

        {/* Back to In-House Band */}
        <section className="bg-stone border-t border-line py-14">
          <div className="mx-auto max-w-[1216px] px-5 md:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
                In-House Products
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                Explore Hivecrest&apos;s proprietary enterprise platforms.
              </h2>
            </div>

            <Link
              href="/#works"
              className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-medium text-white hover:bg-raised transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-stone"
            >
              <span>View In-House Platforms</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
