import {
  fleetManagementSystem,
  hims,
  serviceDesk,
  type Product,
} from "@/content/products";

// Approved hero copy. It is not part of Hivecrest_Content.txt. Do not edit the wording here.
export const hero = {
  heading: "Turning your problems into remarkable solutions.",
  /** Words that end a line of the heading on large screens. */
  headingBreaks: ["your", "into"],
  intro:
    "Hivecrest Technologies Private Limited — intelligent software, automation systems, and enterprise platforms.",
} as const;

/**
 * The pages in the hero's browser window, in the order they appear.
 *
 * To show a real screenshot, save it in public/assets/previews/ and set its path, for
 * example `screenshot: "/assets/previews/service-desk.webp"`. Use a 16:9 image at least
 * 1600px wide. While it is null, the page is drawn by components/preview-screens.tsx.
 */
export const previewSlides: readonly {
  product: Product;
  /** Short name on the browser tab. */
  tab: string;
  screenshot: string | null;
}[] = [
  { product: serviceDesk, tab: "Service Desk", screenshot: null },
  { product: fleetManagementSystem, tab: "Fleet Management", screenshot: null },
  { product: hims, tab: "HIMS", screenshot: null },
];

// Written to the client's brief for Home. The summaries condense each product's
// approved Overview in content/products.ts, so keep them in step with it.
export const works = {
  eyebrow: "Our Platforms",
  intro:
    "Hivecrest builds dedicated enterprise software for three industries: fleet logistics, automotive workshops, and hospitals.",
} as const;

export type Platform = {
  product: Product;
  /** Two lines on a desktop card: about 80 characters. */
  summary: string;
};

export const platforms: readonly Platform[] = [
  {
    product: fleetManagementSystem,
    summary:
      "Run vehicles, drivers, trips, maintenance and finances from one central platform.",
  },
  {
    product: serviceDesk,
    summary:
      "Uses AI to turn recorded customer calls into clear insights for service managers.",
  },
  {
    product: hims,
    summary:
      "Brings patient records, appointments, billing and departments into one platform.",
  },
];

// The client's mock-up of the Home section. "seven" is the length of `gjCategories`.
export const collaborations = {
  heading: "Collaborations",
  partners: "Hivecrest × GJ Global",
  summary: "Together, we work across seven domains.",
  link: "Explore collaborations",
} as const;

/** The approved About text, ending before the tagline, which is already the hero heading. */
export const homeAbout =
  "Hivecrest Technologies Private Limited is a technology-driven startup specialising in intelligent software, automation systems, and enterprise platforms. We bring together engineering expertise and business understanding.";
