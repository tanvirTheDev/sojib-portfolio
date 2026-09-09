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
  calendly: "https://calendly.com/showfill",
} as const;

export type Social = { label: string; url?: string };

export const SOCIALS: Social[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/showfill/" },
  { label: "Behance", url: "https://www.behance.net/showfill" },
  { label: "Dribbble", url: "https://dribbble.com/showfill" },
];

export const SOCIAL_ICONS_AVAILABLE = true;
