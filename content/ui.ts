// [UI] labels: functional wording that is not in the approved copy (UX_DECISIONS.md).

export const ui = {
  cta: "Get in touch",
  nav: {
    products: "Products",
    gjGlobal: "GJ Global Portfolio",
    about: "About",
  },
  gjTag: "GJ Global",
  explore: (name: string) => `Explore ${name}`,
  moduleCount: (count: number) => `${count} modules`,

  // Read by assistive technology or shown only on keyboard focus.
  skipToContent: "Skip to content",
  mainNav: "Main",
  footerNav: "Footer",
  menu: "Menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  contact: "Contact",
} as const;
