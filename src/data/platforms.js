import { inHouseProducts } from "./siteContent";

export const platforms = inHouseProducts.map((p) => ({
  slug: p.id, // "fleet-management", "service-desk", "hims"
  name: p.name,
  shortName: p.shortName,
  tagline: p.tagline,
  overview: p.summary, // siteContent.js stores overview text in `summary`
  modules: p.modules, // [{ title, description }]
  value: p.businessValue, // string[]
  visual: { type: "map" },
}));

export const getPlatform = (slug) => platforms.find((p) => p.slug === slug);
