import { gjGlobalPortfolio } from "./siteContent";

const localPortfolioMeta = {
  "gj_edu.webp": {
    src: "/assets/portfolio/gj_edu.webp",
    width: 1500,
    height: 1000,
  },
  "attendix.webp": {
    src: "/assets/portfolio/attendix.webp",
    width: 1500,
    height: 1000,
  },
  "assetpro.webp": {
    src: "/assets/portfolio/assetpro.webp",
    width: 1500,
    height: 1000,
  },
  "autocare_360.webp": {
    src: "/assets/portfolio/autocare_360.webp",
    width: 1500,
    height: 1000,
  },
  "parkezy.webp": {
    src: "/assets/portfolio/parkezy.webp",
    width: 1500,
    height: 1000,
  },
  "gj_concierge.webp": {
    src: "/assets/portfolio/gj_concierge.webp",
    width: 1500,
    height: 1000,
  },
};

function toPartnerSlug(name) {
  return name
    .split("–")[0]
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function resolveLocalImageMeta(imageUrl) {
  if (!imageUrl) return null;
  const filename = imageUrl.split("/").pop();
  return localPortfolioMeta[filename] || null;
}

export const partnerMeta = {
  sectionTitle: gjGlobalPortfolio.sectionTitle,
  partnerName: gjGlobalPortfolio.partnerName,
  disclaimer: gjGlobalPortfolio.disclaimer,
};

export const partnerDomains = gjGlobalPortfolio.domains.map((d) => ({
  id: d.id,
  domain: d.name,
  products: d.products.map((p) => {
    const imageMeta = resolveLocalImageMeta(p.image);
    return {
      slug: toPartnerSlug(p.name),
      name: p.name,
      summary: p.summary,
      image: imageMeta ? imageMeta.src : null,
      imageMeta,
      domain: d.name,
    };
  }),
}));

export const partnerProducts = partnerDomains.flatMap((d) => d.products);

export const featuredPartnerProducts = partnerProducts.filter(
  (p) => p.imageMeta !== null
);
