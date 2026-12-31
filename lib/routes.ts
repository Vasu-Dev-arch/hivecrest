export const routes = {
  home: "/",
  gjGlobal: "/gj-global-portfolio",
  about: "/about",
  contact: "/contact",
} as const;

/** Contact page link. `interest` preselects the form's "Interested in" field. */
export function contactHref(interest?: string) {
  return interest ? `${routes.contact}?interest=${interest}` : routes.contact;
}
