import { notFound } from "next/navigation";
import { platforms, getPlatform } from "@/data/platforms";
import Navbar from "@/components/Navbar";
import ProductView from "@/components/ProductView";
import { SiteFooter } from "@/components/ContactFooter";

// Note: `dynamicParams` is omitted because `cacheComponents` is enabled in next.config.mjs;
// unknown slugs fall through to `notFound()` below.
export function generateStaticParams() {
  return platforms.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const platform = getPlatform(slug);

  if (!platform) {
    return {
      title: "Platform Not Found | Hivecrest Technologies",
    };
  }

  return {
    title: `${platform.name} | Hivecrest Technologies`,
    description: platform.tagline,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const platform = getPlatform(slug);

  if (!platform) {
    notFound();
  }

  const otherProducts = platforms.filter((p) => p.slug !== slug);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <ProductView platform={platform} otherProducts={otherProducts} />
      </main>
      <SiteFooter />
    </div>
  );
}
