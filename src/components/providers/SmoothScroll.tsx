"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";
import { cancelFrame, frame } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Lenis inertial scrolling, driven off Motion's rAF loop so scroll-linked
 * values and the smoothed scroll position update in the same frame
 * (otherwise scroll-scrubbed sections jitter by one frame).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }

    frame.update(update, true);
    return () => cancelFrame(update);
  }, [reduced]);

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.09,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        // Native momentum on touch feels better than a JS-smoothed one.
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
