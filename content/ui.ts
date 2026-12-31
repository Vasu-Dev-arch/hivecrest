// [UI] labels: functional wording that is not in the approved copy (UX_DECISIONS.md).

export const ui = {
  cta: "Get in Touch",
  nav: {
    home: "Home",
    products: "Products",
    collaborations: "Collaborations",
    about: "About",
    contact: "Contact",
  },
  exploreWorks: "Explore Our Works",
  exploreProduct: "Explore Product",
  productsOverview: "Products overview",
  allProducts: "All products",
  moduleCount: (count: number) => `${count} modules`,
  breadcrumb: "Breadcrumb",
  productIndex: "Products on this page",
  preview: (name: string) => `${name}: illustrative interface preview`,

  // Product page section labels are the approved headings in Hivecrest_Content.txt.
  product: {
    overview: "Overview",
    modules: "Key Modules & Capabilities",
    modulesShort: "Modules",
    value: "Business Value",
    showAll: "Show all modules",
    showExplorer: "Back to module explorer",
    moduleOf: (n: string, total: number) =>
      `${n} / ${String(total).padStart(2, "0")}`,
    sections: "Product sections",
  },

  collaborationsHeading: "Our Collaborations",
  /** Dictated by the client for the Home section. */
  collaborationsSubtitle:
    "Hivecrest Technologies × GJ Global IT Ventures Private Limited",
  viewCollaborations: (count: number) => `View all ${count} collaborations`,
  readMore: "Read more",
  enquire: "Enquire",
  gjTag: "GJ Global",
  productPreview: (name: string) => `${name} product preview`,

  founderLink: "Read the full message",
  footerExplore: "Explore",

  address: "Address",
  email: "Email",
  copy: "Copy",
  copied: "Copied",

  form: {
    title: "Send an Enquiry",
    hint: "Nothing is stored on this site. Your enquiry opens in your own email app, ready to send.",
    hintDirect: "Your enquiry is emailed straight to our team.",
    hivecrestGroup: "Hivecrest products",
    gjGroup: "GJ Global Portfolio",
    send: "Send enquiry",
    sending: "Sending…",
    sentTitle: "Enquiry sent",
    sentHint: (email: string) =>
      `Your enquiry has been delivered to ${email}.`,
    another: "Send another enquiry",
    failed:
      "The enquiry could not be sent. Nothing was lost: open it in your email app instead, or try again.",
    retry: "Try again",
    errors: {
      name: "Enter your full name.",
      email: "Enter your work email address.",
      emailFormat: "Enter an email address in the form name@company.com.",
      message: "Tell us briefly what you would like to discuss.",
    },
    name: "Full name",
    email: "Work email",
    organization: "Organization",
    optional: "(optional)",
    interest: "Interested in",
    general: "General enquiry",
    message: "Message",
    submit: "Review enquiry",
    reviewTitle: "Check your enquiry",
    reviewHint: (email: string) =>
      `It has not been sent yet. Open your email app to send it to ${email}.`,
    openEmail: "Open in email app",
    edit: "Edit enquiry",
    subject: (interest: string, name: string) =>
      `Enquiry: ${interest} — ${name}`,
  },

  // Read by assistive technology or shown only on keyboard focus.
  skipToContent: "Skip to content",
  mainNav: "Main",
  footerNav: "Footer",
  menu: "Menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  copyEmail: "Copy email address",
} as const;
