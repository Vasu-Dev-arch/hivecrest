import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { EmailLink } from "@/components/email-link";
import { Logo } from "@/components/logo";
import { SectionCurve } from "@/components/section-curve";
import { company } from "@/content/company";
import { productPath, products, productsHeading } from "@/content/products";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

const exploreLinks = [
  { href: routes.home, label: ui.nav.home },
  { href: routes.products, label: ui.nav.products },
  { href: routes.collaborations, label: ui.nav.collaborations },
  { href: routes.about, label: ui.nav.about },
  { href: routes.contact, label: ui.nav.contact },
];

const linkClass = "inline-block py-1.5 transition-colors hover:text-accent";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-obsidian-950 text-base">
      {/* Every page ends on an ivory band, which this curve hands over to the footer. */}
      <SectionCurve from="ivory" to="footer" shape="ridge" />
      <div className="wrap pt-12 pb-10 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo wide />
            <p className="mt-4 max-w-xs text-muted">{company.tagline}</p>
          </div>

          <nav
            aria-label={ui.footerNav}
            className="grid gap-10 lg:col-span-5 lg:grid-cols-5 lg:gap-8"
          >
            <FooterColumn heading={productsHeading} className="lg:col-span-3">
              <ul className="text-muted">
                {products.map((product) => (
                  <li key={product.slug}>
                    <Link href={productPath(product)} className={linkClass}>
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
            <FooterColumn heading={ui.footerExplore} className="lg:col-span-2">
              <ul className="text-muted">
                {exploreLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={linkClass}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </nav>

          <FooterColumn heading={ui.cta} className="lg:col-span-3">
            <address className="grid gap-3 py-1.5 text-muted not-italic">
              <p className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
                {company.address}
              </p>
              <p className="flex gap-3">
                <Mail aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
                <EmailLink className="min-w-0" />
              </p>
            </address>
          </FooterColumn>
        </div>

        <p className="mt-14 border-t border-line pt-7 text-sm text-muted">
          © {company.legalName}
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  heading,
  className,
  children,
}: {
  heading: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="mb-2 font-semibold">{heading}</h2>
      {children}
    </div>
  );
}
