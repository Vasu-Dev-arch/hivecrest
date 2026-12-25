import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { companyInfo } from "@/data/siteContent";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title:
    "Hivecrest Technologies Private Limited | Turning your problems into remarkable solutions",
  description: companyInfo.about,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakarta.className} bg-white text-slate-900 antialiased selection:bg-amber-100 selection:text-amber-900 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
