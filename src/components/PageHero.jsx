import Link from "next/link";
import Rise from "@/components/Rise";

export default function PageHero({
  breadcrumbs,
  title,
  tagline,
  lead,
  secondaryLead,
  actions,
}) {
  return (
    <section className="bg-canvas pt-14 pb-14 lg:pt-20 lg:pb-16 border-b border-line">
      <div className="mx-auto max-w-[1216px] px-5 md:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-body flex flex-wrap items-center gap-2"
          >
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <span key={crumb.label} className="inline-flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {isLast || !crumb.href ? (
                    <span className="text-gold-text">{crumb.label}</span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="hover:text-ink transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        <Rise>
          <h1 className="mt-6 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold tracking-[-0.035em] leading-[1.04] text-ink max-w-4xl">
            {title}
          </h1>
        </Rise>

        {tagline && (
          <p className="mt-4 text-xl md:text-2xl font-medium text-gold-text max-w-3xl">
            {tagline}
          </p>
        )}

        {lead && (
          <div className="mt-8 pt-8 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-5 items-start">
            {secondaryLead ? (
              <>
                <div className="lg:col-span-6">
                  <p className="text-[18px] leading-8 text-ink">{lead}</p>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-[17px] leading-7 text-body max-w-[60ch]">
                    {secondaryLead}
                  </p>
                </div>
              </>
            ) : (
              <div className="lg:col-span-8">
                <p className="text-[17px] leading-7 text-body max-w-[62ch]">
                  {lead}
                </p>
              </div>
            )}
          </div>
        )}

        {actions && (
          <div className="mt-8 flex flex-wrap items-center gap-5">{actions}</div>
        )}
      </div>
    </section>
  );
}
