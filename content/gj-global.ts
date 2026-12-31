// Approved copy from Hivecrest_Content.txt, verbatim. Do not edit the wording here.

export type GjProduct = {
  slug: string;
  name: string;
  /** The text after the dash in the approved product heading. */
  type: string;
  description: string;
  /** Product artwork in public/, or null where none has been supplied. */
  image: string | null;
};

export type GjCategory = {
  /** Anchor on the collaborations page. */
  slug: string;
  name: string;
  /** Label on the Home tiles, from the client's mock-up. */
  shortName: string;
  products: readonly GjProduct[];
};

export const gjGlobal = {
  /** Contact form interest for the portfolio as a whole. */
  slug: "collaborations",
  eyebrow: "Development Collaboration",
  title: "GJ Global Product Portfolio",
  heading: "Expanding Enterprise Technology Capabilities Through Collaboration",
  intro: [
    "Through its development collaboration with GJ Global IT Ventures Private Limited, Hivecrest Technologies extends its technology offerings across additional enterprise domains.",
    "The following products are part of the GJ Global portfolio and are presented separately from Hivecrest's in-house products.",
  ],
} as const;

export const gjCategories: readonly GjCategory[] = [
  {
    slug: "education",
    name: "Education Management",
    shortName: "Education",
    products: [
      {
        slug: "gj-edu",
        name: "GJ Edu",
        type: "Education Management System",
        description: "A digital platform designed to support educational institution administration, including admissions, student records, attendance and academic management.",
        image: "/assets/portfolio/gj_edu.webp",
      },
      {
        slug: "gj-lms",
        name: "GJ LMS",
        type: "Learning Management System",
        description: "A digital learning platform designed to support online learning activities, academic content delivery and learning management.",
        image: null,
      },
    ],
  },
  {
    slug: "hr-and-workforce",
    name: "HR & Workforce Management",
    shortName: "HR & Workforce",
    products: [
      {
        slug: "attendix",
        name: "Attendix",
        type: "Smart Attendance Management",
        description: "A workforce attendance management solution designed to support employee attendance tracking and organizational workforce monitoring.",
        image: "/assets/portfolio/attendix.webp",
      },
      {
        slug: "peopleops-pro",
        name: "PeopleOps Pro",
        type: "HR & Workforce Management",
        description: "An enterprise platform designed to support human resource administration, employee management and workforce operations.",
        image: null,
      },
    ],
  },
  {
    slug: "retail",
    name: "Retail & Commerce",
    shortName: "Retail",
    products: [
      {
        slug: "bizpro",
        name: "BizPro",
        type: "Retail & Business Management",
        description: "A business management solution designed to support digital retail operations and day-to-day business management activities.",
        image: null,
      },
    ],
  },
  {
    slug: "asset-and-facility",
    name: "Asset & Facility Management",
    shortName: "Asset & Facility",
    products: [
      {
        slug: "assetpro",
        name: "AssetPro",
        type: "Asset Management System",
        description: "A centralized solution designed to support asset tracking, asset records and maintenance-related management.",
        image: "/assets/portfolio/assetpro.webp",
      },
      {
        slug: "pms360",
        name: "PMS360",
        type: "Property Management System",
        description: "A property management solution designed to support property-related administration and operational management.",
        image: null,
      },
      {
        slug: "bms360",
        name: "BMS360",
        type: "Building Management System",
        description: "A building management solution designed to support building operations and facility management activities.",
        image: null,
      },
    ],
  },
  {
    slug: "automotive",
    name: "Automotive",
    shortName: "Automotive",
    products: [
      {
        slug: "autocare-360",
        name: "AutoCare 360",
        type: "Garage Management System",
        description: "A digital platform designed for automotive garages and service centres to manage service bookings, job cards, inventory, billing and customer service operations.",
        image: "/assets/portfolio/autocare_360.webp",
      },
    ],
  },
  {
    slug: "smart-parking",
    name: "Smart Parking",
    shortName: "Smart Parking",
    products: [
      {
        slug: "parkezy",
        name: "ParkEZY",
        type: "Smart Parking Management System",
        description: "A smart parking solution designed to support parking access, parking slot availability, automated allocation and digital payment management.",
        image: "/assets/portfolio/parkezy.webp",
      },
    ],
  },
  {
    slug: "hospitality",
    name: "Hospitality & Guest Services",
    shortName: "Hospitality",
    products: [
      {
        slug: "gj-concierge",
        name: "GJ Concierge",
        type: "Hospitality & Service Management",
        description: "A digital hospitality solution designed to streamline guest services, service requests, QR-based interactions and operational coordination.",
        image: "/assets/portfolio/gj_concierge.webp",
      },
    ],
  },
];

export const gjProducts: readonly GjProduct[] = gjCategories.flatMap(
  (category) => category.products,
);
