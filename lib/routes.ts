export const routes = {
  home: "/",
  products: "/products",
  collaborations: "/collaborations",
  about: "/about",
  founder: "/about#founder",
  contact: "/contact",
} as const;

/** Contact page link. `interest` preselects the form's "Interested in" field. */
export function contactHref(interest?: string) {
  return interest ? `${routes.contact}?interest=${interest}` : routes.contact;
}
