import { gjGlobalPortfolio } from "./siteContent";

export const partnerMeta = {
  sectionTitle: gjGlobalPortfolio.sectionTitle,
  partnerName: gjGlobalPortfolio.partnerName,
  disclaimer: gjGlobalPortfolio.disclaimer,
};

export const partnerDomains = gjGlobalPortfolio.domains.map((d) => ({
  id: d.id,
  domain: d.name,
  products: d.products.map((p) => ({
    name: p.name,
    summary: p.summary,
    image: p.image,
    domain: d.name,
  })),
}));

export const partnerProducts = partnerDomains.flatMap((d) => d.products);
