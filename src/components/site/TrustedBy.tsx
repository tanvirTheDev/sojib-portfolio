"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { TRUSTED_BY_HEADING, TRUSTED_BY_BRANDS } from "@/lib/trustedBy";
import { inView, riseIn } from "@/lib/motion";

/**
 * Sits between Hero and Projects on the Figma frame — a full-bleed strip
 * that overflows the 1720 shell on both sides, so it reads as a marquee
 * rather than a static row that happens to be wider than the viewport.
 */
export function TrustedBy() {
  // Two copies back to back, same trick as Testimonials/Gallery: the track
  // slides exactly one copy's width so the loop restarts unseen.
  const track = [...TRUSTED_BY_BRANDS, ...TRUSTED_BY_BRANDS];

  return (
    <section aria-label="Trusted by" className="section-y w-full">
      <motion.p
        data-reveal
        variants={riseIn}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="text-center text-[clamp(1.1rem,1.4vw,24px)] leading-[1.334] font-semibold tracking-[-0.2517px] text-ink"
      >
        {TRUSTED_BY_HEADING}
      </motion.p>

      <div className="edge-fade-x group mt-9 flex w-full overflow-hidden">
        <div
          style={{ "--marquee-duration": "42s" } as React.CSSProperties}
          className={cn(
            "marquee-track flex w-max items-center",
            "group-hover:[animation-play-state:paused]",
          )}
        >
          {track.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="mr-15 shrink-0 text-base leading-6 font-medium whitespace-nowrap text-muted"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
