export type Plan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  /** The middle plan is the dark, emphasised one. */
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Web Design",
    price: "$99",
    description:
      "Best for growing businesses that need a modern conversion-focused Landing Page.",
    features: [
      "1 Landing Page Design",
      "Mobile Responsive Design",
      "UP to 3 Revision",
      "Figma Source File",
      "Design System",
      "Developer Handoff",
      "30 Days Free Support",
    ],
  },
  {
    name: "Mobile App Design",
    price: "$149",
    description:
      "Best for startup's that need an intuitive and scalable Mobile application.",
    featured: true,
    features: [
      "Up to 10 pages",
      "Unlimited Revision",
      "Figma Source File",
      "Interactive Prototype",
      "Design System",
      "Developer Handoff",
      "30 Days Free Support",
    ],
  },
  {
    name: "SaaS Dashboard Design",
    price: "$149",
    description:
      "Best for businesses that need a clean and data-driven dashboard experience.",
    features: [
      "Up to 3 pages",
      "Dashboard UX Structure",
      "Mobile Responsive",
      "Unlimited Revision",
      "Figma Source File",
      "Developer Handoff",
      "30 Days Support",
    ],
  },
];
