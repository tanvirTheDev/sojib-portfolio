"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How far the element is allowed to chase the cursor, in px. */
  strength?: number;
};

/**
 * Pulls its child toward the pointer while hovered, then springs home.
 * Used on the primary CTAs so buttons feel like they want to be clicked.
 */
export function Magnetic({ children, className, strength = 14 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const x = useSpring(px, { stiffness: 260, damping: 20, mass: 0.6 });
  const y = useSpring(py, { stiffness: 260, damping: 20, mass: 0.6 });

  // The inner layer trails slightly further for a subtle parallax.
  const innerX = useTransform(x, (v) => v * 0.35);
  const innerY = useTransform(y, (v) => v * 0.35);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);

    // Normalise to the element's own half-extents so wide and small
    // elements travel the same distance at the same relative offset.
    px.set((dx / (rect.width / 2)) * strength);
    py.set((dy / (rect.height / 2)) * strength);
  }

  function reset() {
    px.set(0);
    py.set(0);
  }

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <motion.div style={{ x: innerX, y: innerY }}>{children}</motion.div>
    </motion.div>
  );
}
