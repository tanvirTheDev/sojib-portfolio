"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CounterProps = {
  to: number;
  /** Rendered straight after the number, e.g. "+" or "%". */
  suffix?: string;
  duration?: number;
  className?: string;
};

/**
 * Counts up once the number scrolls into view.
 * Writes to `textContent` directly so React doesn't re-render 60x a second.
 */
export function Counter({ to, suffix = "", duration = 1.8, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduced || !isInView) {
      // Always leave the real value behind, animated or not.
      if (reduced) el.textContent = `${to}${suffix}`;
      return;
    }

    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [isInView, reduced, to, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {/* Server render and no-JS fallback show the final value. */}
      {to}
      {suffix}
    </span>
  );
}
