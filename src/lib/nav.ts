export type NavLink = {
  label: string;
  href: string;
  /** Section id on the home page, when the link is an in-page jump. */
  section?: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/#home", section: "home" },
  { label: "Project", href: "/#projects", section: "projects" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "Pricing", href: "/#pricing", section: "pricing" },
  { label: "About", href: "/about" },
];

export const CONTACT = {
  email: "sojibrahmanuxui@gmail.com",
  phone: "+880 1568 846132",
} as const;

export type Social = { label: string; url?: string };

/**
 * Figma draws LinkedIn, Behance and Dribbble marks in the footer, but the
 * file carries no destinations and the client has not supplied profile URLs.
 * Entries without a url render as plain marks rather than dead links.
 */
export const SOCIALS: Social[] = [
  { label: "LinkedIn" },
  { label: "Behance" },
  { label: "Dribbble" },
];

/**
 * The brand marks themselves could not be downloaded — Figma's asset CDN was
 * returning 202 throughout this build. Until the three SVGs land in
 * public/icons/social-{linkedin,behance,dribbble}.svg, each shows a monogram
 * tile. Brand logos are not something to redraw by hand.
 */
export const SOCIAL_ICONS_AVAILABLE = false;
