"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { inView } from "@/lib/motion";

const SOURCE = {
  top: "/icons/process-arrow-top.svg",
  bottom: "/icons/process-arrow-bottom.svg",
} as const;

/**
 * The hand-drawn connector between two process cards.
 *
 * The artwork is the exported Figma vector; the "drawing" effect comes from
 * wiping a clip-path across it in the direction the stroke travels, rather
 * than a pathLength tween, which would need the path redrawn by hand.
 */
export function ProcessArrow({
  variant,
  className,
}: {
  variant: keyof typeof SOURCE;
  className?: string;
}) {
  return (
    <motion.div
      aria-hidden
      className={cn("aspect-[131/61]", className)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={{
        hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        show: {
          clipPath: "inset(0 0% 0 0)",
          opacity: 1,
          transition: { duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      <div className="relative size-full">
        <Image
          src={SOURCE[variant]}
          alt=""
          fill
          sizes="137px"
          className="object-contain"
        />
      </div>
    </motion.div>
  );
}
