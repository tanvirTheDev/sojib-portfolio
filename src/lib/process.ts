/**
 * Figma's asset CDN answered every export request for this section with 202
 * (queued, never ready) while it was built, so the three watermarks and the
 * two connector arrows are not in the repo yet. Everything that consumes them
 * is written and guarded by this flag — flip it to true once
 *   public/img/process/{idea,design,launch}.png
 *   public/icons/process-arrow-{top,bottom}.svg
 * are downloaded, and the art appears with no other change.
 */
export const PROCESS_ART_AVAILABLE = false;

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  /** Faint watermark behind the copy. */
  image: string;
  /** Resting tilt in degrees — the outer cards lean, the middle one sits flat. */
  tilt: number;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Share Your Idea",
    description:
      "Tell me about your project — a new website, product redesign, or app you're building. We'll discuss your goals, target users, and vision together to get clear direction from day one.",
    image: "/img/process/idea.png",
    tilt: -4,
  },
  {
    number: "02",
    title: "Research & Design",
    description:
      "I'll research your users and market, map out the user flow, and craft clean, intuitive UI designs in Figma from wireframes to high-fidelity screens and interactive prototypes.",
    image: "/img/process/design.png",
    tilt: 0,
  },
  {
    number: "03",
    title: "Launch & Support",
    description:
      "Once you approve the final design, I'll hand off developer-ready files (or build it myself) and provide post-launch support to make sure everything looks and works perfectly.",
    image: "/img/process/launch.png",
    tilt: 4,
  },
];
