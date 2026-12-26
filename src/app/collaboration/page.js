import { partnerMeta } from "@/data/partnerProducts";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import PartnerCatalog from "@/components/PartnerCatalog";
import ClosingCta from "@/components/ClosingCta";
import { SiteFooter } from "@/components/ContactFooter";

export const metadata = {
  title: `${partnerMeta.sectionTitle} | Hivecrest Technologies`,
  description: partnerMeta.disclaimer,
};

export default function CollaborationPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Collaboration" },
          ]}
          title={partnerMeta.sectionTitle}
          lead={`Developed in collaboration with ${partnerMeta.partnerName}, presented separately from Hivecrest's in-house products.`}
        />

        <section className="bg-canvas py-16 lg:py-20">
          <div className="mx-auto max-w-[1216px] px-5 md:px-8">
            <PartnerCatalog />
          </div>
        </section>

        <ClosingCta
          title="Hivecrest In-House Works"
          subtitle="Explore Hivecrest's proprietary enterprise platforms."
          href="/#works"
          label="Explore Platforms"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
