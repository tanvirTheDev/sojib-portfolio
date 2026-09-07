"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitText } from "@/components/motion/SplitText";
import { inView, riseIn } from "@/lib/motion";

/**
 * Every About section is the same shape: a 280px label column on the left —
 * orange square, title, and a quiet caption — beside a 900px content column.
 */
export function AboutSection({
  title,
  caption,
  children,
  className,
  id,
}: {
  title: string;
  caption?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("shell section-y", className)}>
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start lg:gap-16">
        <div className="lg:h-24 lg:w-[280px] lg:shrink-0">
          <div className="flex items-center gap-4">
            <motion.span
              aria-hidden
              initial={{ scale: 0, rotate: -45 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={inView}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="size-6 shrink-0 bg-brand"
            />
            <SplitText
              as="h2"
              text={title}
              step={0.05}
              className="text-[clamp(1.85rem,2.5vw,48px)] leading-[1.167] font-medium tracking-[-1.44px] text-ink"
            />
          </div>

          {caption && (
            <motion.p
              data-reveal
              variants={riseIn}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              transition={{ delay: 0.15 }}
              className="mt-3 text-[clamp(1rem,1.04vw,20px)] leading-[1.4] text-muted lg:ml-10 lg:mt-2"
            >
              {caption}
            </motion.p>
          )}
        </div>

        <div className="w-full lg:max-w-[900px]">{children}</div>
      </div>
    </section>
  );
}
