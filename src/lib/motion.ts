import type { Transition, Variants } from "motion/react";

/**
 * Shared motion language for the whole site.
 * Everything animates on transform/opacity only so the compositor does the work.
 */

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_SOFT = [0.25, 0.4, 0.25, 1] as const;

export const spring: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 28,
  mass: 0.9,
};

export const springSoft: Transition = {
  type: "spring",
  stiffness: 140,
  damping: 22,
};

/** Viewport config used by every scroll reveal — fires once, slightly early. */
export const inView = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Parent that releases its children one after another. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
});

/** The default section entrance: rise + fade. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT_EXPO },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE_SOFT } },
};

/** Cards settle in with a touch of scale so grids feel physical. */
export const cardIn: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: EASE_OUT_EXPO },
  },
};

/**
 * Headline words wipe up from behind a mask. The parent must clip
 * (`overflow-hidden`) for the mask to read.
 */
export const wordUp: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.9, ease: EASE_OUT_EXPO },
  },
};

/** Media reveals by uncovering itself rather than fading — reads richer. */
export const clipUp: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    transition: { duration: 1.1, ease: EASE_OUT_EXPO },
  },
};
