import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { companyInfo } from "@/data/siteContent";
import MotionProvider from "@/components/MotionProvider";
import ScrollToTop from "@/components/ScrollToTop";

const spaceGrotesk = Space_Grotesk({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://hivecrest.tech"
  ),
  title:
    "Hivecrest Technologies Private Limited | Turning your problems into remarkable solutions",
  description: companyInfo.about,
  openGraph: {
    type: "website",
    siteName: "Hivecrest Technologies",
    title: "Hivecrest Technologies Private Limited",
    description: companyInfo.tagline,
    images: [
      {
        url: "/assets/Hivecrest_Logo.png",
        width: 85,
        height: 85,
        alt: "Hivecrest Technologies",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-canvas text-ink antialiased selection:bg-gold-bright/30 selection:text-ink overflow-x-clip">
        <MotionProvider>
          {children}
          <ScrollToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
