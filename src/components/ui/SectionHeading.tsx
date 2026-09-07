"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SplitText } from "@/components/motion/SplitText";
import { inView, riseIn } from "@/lib/motion";

type SectionHeadingProps = {
  /** Small bordered pill above the title, e.g. "My Projects". */
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
  /** Heading level — only one h1 exists per page (the hero). */
  as?: "h2" | "h3";
};

/**
 * The pill + heading pair that opens most sections of the design.
 * Figma: pill 57.691px tall on #f7f7f7, title 48/56 semibold.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  as = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-[16.969px]",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <motion.span
        data-reveal
        variants={riseIn}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className={cn(
          "inline-flex items-center justify-center rounded-[11.313px] border-[1.414px] border-line bg-well backdrop-blur-[16.969px]",
          "px-[14.141px] py-[14.141px] leading-7 tracking-[-0.2263px] text-ink",
          "text-[clamp(0.95rem,1.16vw,20px)]",
        )}
      >
        {eyebrow}
      </motion.span>

      <SplitText
        as={as}
        text={title}
        step={0.045}
        className={cn(
          "font-semibold text-ink",
          "text-[clamp(1.85rem,2.79vw,48px)] leading-[1.167]",
        )}
      />

      {subtitle && (
        <motion.p
          data-reveal
          variants={riseIn}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          transition={{ delay: 0.15 }}
          className={cn(
            "max-w-[560px] text-muted",
            "text-[clamp(0.95rem,1.16vw,20px)] leading-[1.4] tracking-[-0.2237px]",
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
