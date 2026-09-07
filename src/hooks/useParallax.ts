"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type RefObject } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Drifts an element as its container crosses the viewport.
 *
 * Returns the ref to attach to the *container* plus a `y` motion value for the
 * moving layer. `distance` is the total travel in px across the whole pass —
 * negative values move the layer up as you scroll down.
 */
export function useParallax(distance = 60): {
  ref: RefObject<HTMLDivElement | null>;
  y: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [distance / 2, -distance / 2],
  );

  return { ref, y };
}
