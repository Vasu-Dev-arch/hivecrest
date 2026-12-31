import {
  fleetManagementSystem,
  hims,
  serviceDesk,
  type Product,
} from "@/content/products";

// Approved hero copy. It is not part of Hivecrest_Content.txt. Do not edit the wording here.
export const hero = {
  heading: "Turning your problems into remarkable solutions.",
  intro:
    "Hivecrest Technologies Private Limited — intelligent software, automation systems, and enterprise platforms.",
  previewTitle: "Operations Overview",
  /** Short platform names, used only in the preview card. */
  previewNames: {
    fleet: "Fleet Management",
    serviceDesk: "Service Desk AI Calls",
    hims: "HIMS",
  },
} as const;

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
  /** Slugs of the three modules named on the card. */
  capabilities: readonly string[];
};

export const platforms: readonly Platform[] = [
  {
    product: fleetManagementSystem,
    summary:
      "Run vehicles, drivers, trips, maintenance and finances from one central platform.",
    capabilities: [
      "trip-and-transportation-management",
      "driver-and-crew-management",
      "financial-management",
    ],
  },
  {
    product: serviceDesk,
    summary:
      "Uses AI to turn recorded customer calls into clear insights for service managers.",
    capabilities: [
      "mom-ai-transcription",
      "tone-analysis",
      "call-classification",
    ],
  },
  {
    product: hims,
    summary:
      "Brings patient records, appointments, billing and departments into one platform.",
    capabilities: [
      "electronic-medical-records",
      "pharmacy-management",
      "laboratory-management",
    ],
  },
];

/** The approved About text, ending before the tagline, which is already the hero heading. */
export const homeAbout =
  "Hivecrest Technologies Private Limited is a technology-driven startup specialising in intelligent software, automation systems, and enterprise platforms. We bring together engineering expertise and business understanding.";
