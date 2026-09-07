"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Trailing cursor: a hard dot that tracks the pointer exactly, plus a ring
 * that lags behind it. Any element can restyle it declaratively:
 *
 *   data-cursor="hover"            → ring grows
 *   data-cursor="view"             → ring fills and shows a label
 *   data-cursor-label="View case"  → overrides the label text
 *
 * Renders nothing on touch devices or under prefers-reduced-motion.
 */
export function Cursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"idle" | "hover" | "view">("idle");
  const [label, setLabel] = useState("View");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });

  // Only fine pointers get a custom cursor.
  useEffect(() => {
    const mql = window.matchMedia("(pointer: fine)");
    setEnabled(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled || reduced) return;

    function onMove(e: PointerEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const hit = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button",
      );

      if (!hit) {
        setMode("idle");
        return;
      }

      const declared = hit.dataset.cursor;
      if (declared === "view") {
        setLabel(hit.dataset.cursorLabel ?? "View");
        setMode("view");
      } else {
        setMode("hover");
      }
    }

    function onLeave() {
      setVisible(false);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, reduced, x, y]);

  if (!enabled || reduced) return null;

  const ringSize = mode === "view" ? 84 : mode === "hover" ? 52 : 30;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-100 hidden md:block"
    >
      {/* Lagging ring */}
      <motion.div
        className="absolute top-0 left-0 flex items-center justify-center rounded-full"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor:
            mode === "view" ? "rgb(225 99 9)" : "rgba(225, 99, 9, 0)",
          borderColor:
            mode === "idle" ? "rgba(33,33,33,0.28)" : "rgba(225,99,9,0.9)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        <span className="absolute inset-0 rounded-full border border-[inherit]" />
        <AnimatePresence>
          {mode === "view" && (
            <motion.span
              key="label"
              className="text-[11px] font-medium tracking-wide text-white"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Exact-tracking dot — hidden while the ring is doing the talking */}
      <motion.div
        className="absolute top-0 left-0 size-1.5 rounded-full bg-ink"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && mode !== "view" ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
