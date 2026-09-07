export type Project = {
  title: string;
  image: string;
  /** Case-study destination. None of these exist yet — the client has not
   *  supplied per-project pages, so cards render as non-navigating until then. */
  href?: string;
};

export const PROJECTS: Project[] = [
  { title: "Dating Mobile Design", image: "/img/projects/dating-mobile.png" },
  { title: "Coffee Shop Landing Page Design", image: "/img/projects/coffee-shop.png" },
  { title: "Brandora", image: "/img/projects/brandora.png" },
  {
    title: "Wellness & Health Landing Page Design",
    image: "/img/projects/wellness.png",
  },
  { title: "AI Powered Website Design", image: "/img/projects/ai-website.png" },
  {
    title: "AI- Investment Mobile App Design",
    image: "/img/projects/ai-investment.png",
  },
];
