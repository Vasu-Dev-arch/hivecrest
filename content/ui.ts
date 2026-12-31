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
  exploreWorks: "Explore our works",
  exploreProduct: "Explore product",
  moduleCount: (count: number) => `${count} modules`,

  collaborationsHeading: "Our Collaborations",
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
    title: "Send an enquiry",
    hint: "Nothing is stored on this site. Your enquiry opens in your own email app, ready to send.",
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
