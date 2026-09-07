"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { inView } from "@/lib/motion";

/**
 * Hand-drawn connector between two process cards.
 *
 * Figma's SVG export wraps the artwork in the canvas background, so only the
 * stroke geometry is kept here. Having the real paths means the arrow can be
 * drawn on with pathLength — the shaft draws first, then the head lands.
 */
const ARROWS = {
  top: {
    viewBox: "0 0 131 71",
    shaft: "M6.45703 57.5346C6.45703 57.5346 17.2724 -6.00163 122.7 31.7029",
    head: "M106.555 14.0986L125.121 32.6651L102.519 37.5086",
  },
  bottom: {
    viewBox: "0 0 143 91",
    shaft: "M12.5059 38.4285C12.5059 38.4285 30.9837 100.173 131.03 49.9012",
    head: "M117.151 69.3419L133.316 48.6511L110.292 46.5983",
  },
} as const;

export function ProcessArrow({
  variant,
  className,
}: {
  variant: keyof typeof ARROWS;
  className?: string;
}) {
  const arrow = ARROWS[variant];

  return (
    <motion.svg
      aria-hidden
      viewBox={arrow.viewBox}
      fill="none"
      className={cn("overflow-visible", className)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
    >
      <motion.path
        d={arrow.shaft}
        stroke="#A3A3A3"
        strokeWidth={3.87475}
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.35 },
              opacity: { duration: 0.2, delay: 0.35 },
            },
          },
        }}
      />
      <motion.path
        d={arrow.head}
        stroke="#A3A3A3"
        strokeWidth={3.87475}
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { duration: 0.4, ease: "easeOut", delay: 1.15 },
              opacity: { duration: 0.15, delay: 1.15 },
            },
          },
        }}
      />
    </motion.svg>
  );
}
