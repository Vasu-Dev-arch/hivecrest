import { ui } from "@/content/ui";
import { routes } from "@/lib/routes";

/** Only what the navigation needs, so module copy stays out of the client bundle. */
export type NavProduct = {
  slug: string;
  href: string;
  name: string;
  audience: string;
};

/** Everything after `Products`, in order. */
export const navLinks = [
  { href: routes.collaborations, label: ui.nav.collaborations },
  { href: routes.about, label: ui.nav.about },
  { href: routes.contact, label: ui.nav.contact },
];
