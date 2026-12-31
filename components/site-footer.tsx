import Link from "next/link";
import { EmailLink } from "@/components/email-link";
import { Logo } from "@/components/logo";
import { company } from "@/content/company";
import { productPath, products } from "@/content/products";
import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

const links = [
  { href: routes.gjGlobal, label: ui.nav.gjGlobal },
  { href: routes.about, label: ui.nav.about },
  { href: routes.contact, label: ui.cta },
];

const linkClass = "inline-block py-1.5 transition-colors hover:text-gold";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-obsidian-900 py-16 text-base lg:py-20">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-16">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-4 max-w-xs text-muted">{company.tagline}</p>
        </div>

        <nav
          aria-label={ui.footerNav}
          className="grid gap-10 lg:col-span-8 lg:grid-cols-8 lg:gap-6"
        >
          <div className="lg:col-span-5">
            <p id="footer-products" className="py-1.5 text-muted">
              {ui.nav.products}
            </p>
            <ul aria-labelledby="footer-products" className="grid gap-2">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={productPath(product)}
                    className="group flex flex-col py-1.5"
                  >
                    <span className="leading-snug transition-colors group-hover:text-gold">
                      {product.name}
                    </span>
                    <span className="text-sm text-muted">
                      {product.audience}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ul className="lg:col-span-3">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="text-muted lg:col-span-4">
          {company.credentials.map((credential) => (
            <li key={credential}>{credential}</li>
          ))}
        </ul>
        <address className="text-muted not-italic lg:col-span-8">
          <p>{company.legalName}</p>
          <p>{company.address}</p>
          <p className="mt-2">
            <EmailLink />
          </p>
        </address>
      </div>
    </footer>
  );
}
