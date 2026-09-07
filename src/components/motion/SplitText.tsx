"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { inView, stagger, wordUp } from "@/lib/motion";

type Segment = {
  text: string;
  /** Paints this run in the brand orange, matching the Figma headline. */
  accent?: boolean;
};

type SplitTextProps = {
  /** Plain string, or runs so parts of the line can be accented. */
  text: string | Segment[];
  className?: string;
  /** Per-word delay. Lower = the line lands faster. */
  step?: number;
  delay?: number;
  /** Play immediately (hero) instead of waiting for the viewport. */
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

/**
 * Splits a headline into words that wipe up from behind a mask.
 *
 * Each word is wrapped in an `overflow-hidden` span so the translate reads as
 * a reveal rather than a slide. The full string stays available to screen
 * readers via `aria-label`, and the animated spans are hidden from them.
 */
export function SplitText({
  text,
  className,
  step = 0.055,
  delay = 0,
  immediate = false,
  as: Tag = "span",
}: SplitTextProps) {
  const segments: Segment[] = typeof text === "string" ? [{ text }] : text;
  const label = segments.map((s) => s.text).join("");

  const animation = immediate
    ? ({ animate: "show" } as const)
    : ({ whileInView: "show", viewport: inView } as const);

  return (
    <Tag className={className} aria-label={label}>
      <motion.span
        aria-hidden
        className="inline"
        variants={stagger(step, delay)}
        initial="hidden"
        {...animation}
      >
        {segments.map((segment, si) => {
          const words = segment.text.split(" ").filter(Boolean);

          return (
            <Fragment key={si}>
              {words.map((word, wi) => (
                <Fragment key={`${si}-${wi}`}>
                  <span
                    // `pb`/`-mb` keep descenders (g, y, j) from being clipped.
                    className={cn(
                      "inline-flex overflow-hidden pb-[0.14em] align-bottom mb-[-0.14em]",
                      segment.accent && "text-brand",
                    )}
                  >
                    <motion.span data-reveal className="inline-block" variants={wordUp}>
                      {word}
                    </motion.span>
                  </span>
                  {/* A real space, outside the mask, so it collapses at line
                      ends instead of pushing the last word onto a new line. */}{" "}
                </Fragment>
              ))}
            </Fragment>
          );
        })}
      </motion.span>
    </Tag>
  );
}
