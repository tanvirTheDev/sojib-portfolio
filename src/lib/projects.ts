export type Project = {
  title: string;
  image: string;
  /** Case-study destination. No per-project pages exist yet, so every card
   *  points at his Dribbble profile — the client's supplied link — rather
   *  than staying a dead click. */
  href?: string;
};

const DRIBBBLE = "https://dribbble.com/showfill";

export const PROJECTS: Project[] = [
  { title: "Dating Mobile Design", image: "/img/projects/dating-mobile.png", href: DRIBBBLE },
  {
    title: "Restaurants Landing Page Design",
    image: "/img/projects/restaurants.png",
    href: DRIBBBLE,
  },
  {
    title: "AI Chatbot SaaS Product UI/UX Design",
    image: "/img/projects/brandora.png",
    href: DRIBBBLE,
  },
  {
    title: "Wellness & Health Landing Page Design",
    image: "/img/projects/wellness.png",
    href: DRIBBBLE,
  },
  {
    title: "AI Powered Website UI/UX Design",
    image: "/img/projects/ai-website.png",
    href: DRIBBBLE,
  },
  {
    title: "AI- Investment Crypto Trading App UI/UX Design",
    image: "/img/projects/ai-investment.png",
    href: DRIBBBLE,
  },
];
