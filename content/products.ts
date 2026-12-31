// Approved copy from Hivecrest_Content.txt, verbatim. Do not edit the wording here.
// Exception: `audience` is the label defined in UX_DECISIONS.md §2.6.

export type ProductModule = {
  n: string;
  slug: string;
  name: string;
  bullets: readonly string[];
};

export type Product = {
  slug: string;
  name: string;
  /** Who the product is for. Always shown wherever the product name appears. */
  audience: string;
  tagline: string;
  overview: readonly string[];
  modules: readonly ProductModule[];
  value: readonly string[];
};

export const productsHeading = "Our Works";

export const fleetManagementSystem: Product = {
  slug: "fleet-management-system",
  name: "Fleet Management System",
  audience: "Fleet & transportation operations",
  tagline: "Complete Visibility. Smarter Fleet Operations. Better Control.",
  overview: [
    "The Hivecrest Fleet Management System is an integrated enterprise platform designed to streamline and manage end-to-end fleet and transportation operations. It provides organizations with a centralized environment to monitor vehicles, manage drivers, coordinate trips, maintain statutory documentation, oversee maintenance activities and track financial performance.",
    "The platform brings multiple operational functions together, helping fleet operators improve coordination, minimize manual administration and gain better visibility into their transportation activities.",
  ],
  modules: [
    {
      n: "01",
      slug: "fleet-and-vehicle-management",
      name: "Fleet & Vehicle Management",
      bullets: [
        "Centralized vehicle registration and profile management.",
        "Vehicle availability and status monitoring.",
        "Driver-to-vehicle allocation.",
        "Vehicle document storage and tracking.",
        "Fleet utilization and performance monitoring.",
      ],
    },
    {
      n: "02",
      slug: "trip-and-transportation-management",
      name: "Trip & Transportation Management",
      bullets: [
        "Transportation booking and trip scheduling.",
        "Trip allocation and delivery coordination.",
        "Contract-based and spot booking management.",
        "Trip status and turnaround monitoring.",
        "Proof of delivery management.",
      ],
    },
    {
      n: "03",
      slug: "driver-and-crew-management",
      name: "Driver & Crew Management",
      bullets: [
        "Driver and crew profile management.",
        "Driver allocation and scheduling.",
        "Driver advances, allowances and settlements.",
        "Crew assignment and operational records.",
      ],
    },
    {
      n: "04",
      slug: "document-and-compliance-management",
      name: "Document & Compliance Management",
      bullets: [
        "Vehicle RC and insurance tracking.",
        "Fitness certificate and permit monitoring.",
        "PUC and road tax documentation.",
        "Document expiry alerts and tracking.",
        "Automated extraction of vehicle information from uploaded documents.",
      ],
    },
    {
      n: "05",
      slug: "maintenance-management",
      name: "Maintenance Management",
      bullets: [
        "Preventive maintenance scheduling.",
        "Vehicle inspection records.",
        "Breakdown and service history.",
        "Maintenance work orders.",
        "Maintenance activity tracking.",
      ],
    },
    {
      n: "06",
      slug: "financial-management",
      name: "Financial Management",
      bullets: [
        "Freight billing and payment tracking.",
        "Trip-wise expense management.",
        "Fuel expense reconciliation.",
        "Toll expense tracking.",
        "Trip profitability analysis.",
      ],
    },
    {
      n: "07",
      slug: "analytics-and-reporting",
      name: "Analytics & Reporting",
      bullets: [
        "Fleet performance dashboards.",
        "Vehicle utilization reports.",
        "Operational performance monitoring.",
        "Financial and expense reports.",
        "Business insights for management decisions.",
      ],
    },
  ],
  value: [
    "Centralizes fleet operations on a unified platform.",
    "Improves vehicle and driver visibility.",
    "Simplifies documentation and compliance tracking.",
    "Reduces manual administrative processes.",
    "Supports better cost control and operational decisions.",
  ],
};

export const serviceDesk: Product = {
  slug: "service-desk",
  name: "Service Desk",
  audience: "Automotive service centres & workshops",
  tagline: "Turning Every Customer Call into Better Service Experiences.",
  overview: [
    "Hivecrest Service Desk is an AI-powered call intelligence and ICRE development platform designed for automotive service centres and workshops.",
    "Customer interactions play an important role in service quality and customer satisfaction. However, manually evaluating calls, identifying communication gaps and monitoring service advisor performance can be challenging.",
    "Service Desk transforms customer conversations into structured information and actionable insights. It helps service managers understand interaction quality, identify improvement opportunities and strengthen customer engagement through intelligent call analysis.",
  ],
  modules: [
    {
      n: "01",
      slug: "mom-ai-transcription",
      name: "MOM AI Transcription",
      bullets: [
        "Converts recorded customer calls into structured text.",
        "Generates searchable call transcripts.",
        "Helps service teams review customer conversations.",
        "Supports structured documentation of customer interactions.",
      ],
    },
    {
      n: "02",
      slug: "tone-analysis",
      name: "Tone Analysis",
      bullets: [
        "Identifies communication tone during customer interactions.",
        "Highlights calm, harsh and neutral communication patterns.",
        "Helps evaluate the quality of customer conversations.",
        "Supports identification of communication improvement areas.",
      ],
    },
    {
      n: "03",
      slug: "call-classification",
      name: "Call Classification",
      bullets: [
        "Categorizes calls into technical, non-technical and feedback-related interactions.",
        "Organizes customer conversations for easier analysis.",
        "Helps identify recurring customer concerns.",
        "Supports structured call monitoring.",
      ],
    },
    {
      n: "04",
      slug: "actionable-reports-and-insights",
      name: "Actionable Reports & Insights",
      bullets: [
        "Generates structured call analysis reports.",
        "Provides role-based reporting for service managers.",
        "Highlights communication gaps and improvement areas.",
        "Supports informed service management decisions.",
      ],
    },
    {
      n: "05",
      slug: "icre-performance-insights",
      name: "ICRE Performance Insights",
      bullets: [
        "Helps evaluate individual ICRE communication performance.",
        "Identifies potential training requirements.",
        "Supports continuous improvement in customer engagement.",
        "Provides insights into service communication quality.",
      ],
    },
    {
      n: "06",
      slug: "repeated-call-prevention",
      name: "Repeated Call Prevention",
      bullets: [
        "Identifies repeated customer outreach patterns.",
        "Helps monitor unnecessary follow-up interactions.",
        "Supports improved customer communication coordination.",
        "Encourages more efficient service operations.",
      ],
    },
    {
      n: "07",
      slug: "customer-interaction-intelligence",
      name: "Customer Interaction Intelligence",
      bullets: [
        "Converts customer call data into structured insights.",
        "Helps service teams understand communication patterns.",
        "Supports better customer engagement strategies.",
        "Improves visibility into service interaction performance.",
      ],
    },
  ],
  value: [
    "Improves customer communication quality.",
    "Strengthens ICRE performance monitoring.",
    "Reduces unnecessary repeated customer interactions.",
    "Helps identify employee training requirements.",
    "Enables data-driven service management.",
    "Supports better customer service experiences.",
  ],
};

export const hims: Product = {
  slug: "hims",
  name: "Hospital Information Management System (HIMS)",
  audience: "Hospitals & healthcare organizations",
  tagline: "Connected Healthcare. Streamlined Hospital Operations.",
  overview: [
    "The Hivecrest Hospital Information Management System (HIMS) is an integrated digital platform designed to streamline hospital administration, patient information management and clinical workflows.",
    "Managing multiple hospital departments, patient records, appointments, billing and administrative activities can create operational complexity.",
    "HIMS brings these essential functions together through a centralized platform, enabling healthcare organizations to manage patient-related information and coordinate departmental operations more efficiently.",
  ],
  modules: [
    {
      n: "01",
      slug: "patient-registration-and-management",
      name: "Patient Registration & Management",
      bullets: [
        "Digital patient registration.",
        "Centralized patient profiles.",
        "Patient information management.",
        "Patient history and record accessibility.",
        "Organized patient data management.",
      ],
    },
    {
      n: "02",
      slug: "outpatient-management",
      name: "Outpatient Management (OP)",
      bullets: [
        "OP registration and patient management.",
        "Appointment scheduling.",
        "Consultation workflow management.",
        "OP billing and payment records.",
        "Outpatient activity tracking.",
      ],
    },
    {
      n: "03",
      slug: "inpatient-management",
      name: "Inpatient Management (IP)",
      bullets: [
        "Patient admission management.",
        "Inpatient record maintenance.",
        "Patient transfer management.",
        "Discharge workflow management.",
        "Inpatient operational coordination.",
      ],
    },
    {
      n: "04",
      slug: "electronic-medical-records",
      name: "Electronic Medical Records (EMR)",
      bullets: [
        "Centralized electronic patient records.",
        "Clinical documentation management.",
        "Patient medical history.",
        "Organized healthcare information.",
        "Improved accessibility to patient records.",
      ],
    },
    {
      n: "05",
      slug: "doctor-and-staff-management",
      name: "Doctor & Staff Management",
      bullets: [
        "Doctor profile management.",
        "Healthcare professional information.",
        "Staff scheduling.",
        "Departmental access management.",
        "Staff administration.",
      ],
    },
    {
      n: "06",
      slug: "pharmacy-management",
      name: "Pharmacy Management",
      bullets: [
        "Medicine inventory management.",
        "Pharmacy stock monitoring.",
        "Medicine dispensing records.",
        "Pharmacy operational management.",
      ],
    },
    {
      n: "07",
      slug: "laboratory-management",
      name: "Laboratory Management",
      bullets: [
        "Laboratory test request management.",
        "Sample tracking.",
        "Laboratory reporting.",
        "Organized laboratory workflows.",
      ],
    },
    {
      n: "08",
      slug: "billing-and-financial-management",
      name: "Billing & Financial Management",
      bullets: [
        "Patient billing management.",
        "Payment tracking.",
        "Financial record maintenance.",
        "Billing-related operational reporting.",
      ],
    },
    {
      n: "09",
      slug: "reports-and-analytics",
      name: "Reports & Analytics",
      bullets: [
        "Hospital operational reports.",
        "Administrative dashboards.",
        "Departmental performance insights.",
        "Patient-related reporting.",
        "Management information for decision-making.",
      ],
    },
    {
      n: "10",
      slug: "integrated-hospital-operations",
      name: "Integrated Hospital Operations",
      bullets: [
        "Centralized departmental workflows.",
        "Coordinated administrative operations.",
        "Connected patient information management.",
        "Improved information accessibility across hospital functions.",
      ],
    },
  ],
  value: [
    "Digitizes essential hospital operations.",
    "Improves patient information management.",
    "Reduces administrative complexity.",
    "Streamlines clinical and departmental workflows.",
    "Supports coordinated hospital management.",
    "Improves operational visibility and reporting.",
  ],
};

/** Hivecrest's in-house products, in content order. */
export const products: readonly Product[] = [
  fleetManagementSystem,
  serviceDesk,
  hims,
];

export function productPath(product: Pick<Product, "slug">) {
  return `/products/${product.slug}`;
}
