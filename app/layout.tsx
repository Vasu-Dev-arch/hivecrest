import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { company } from "@/content/company";
import { productPath, products } from "@/content/products";
import { ui } from "@/content/ui";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const brandName = company.legalName.replace(" Private Limited", "");

export const metadata: Metadata = {
  metadataBase: new URL("https://hivecrest.tech"),
  title: {
    default: company.legalName,
    template: `%s | ${brandName}`,
  },
  description: company.about.sentences[0],
  applicationName: brandName,
  // The site icon is the logo itself, served from public/.
  icons: {
    icon: { url: "/assets/logo.png", type: "image/png", sizes: "512x512" },
    apple: { url: "/assets/logo.png", type: "image/png", sizes: "512x512" },
  },
  openGraph: {
    type: "website",
    siteName: company.legalName,
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
};

const navProducts = products.map((product) => ({
  slug: product.slug,
  href: productPath(product),
  name: product.name,
  audience: product.audience,
}));

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={archivo.variable}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-obsidian-900 px-4 py-3 text-base text-canvas focus:translate-y-0"
        >
          {ui.skipToContent}
        </a>
        <SiteHeader products={navProducts} />
        <main id="main" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
