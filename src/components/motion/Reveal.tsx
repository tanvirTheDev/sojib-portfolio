"use client";

import { motion, type Variants } from "motion/react";
import type { ElementType, ReactNode } from "react";
import { cardIn, fadeIn, inView, riseIn, stagger } from "@/lib/motion";

const PRESETS: Record<string, Variants> = {
  rise: riseIn,
  fade: fadeIn,
  card: cardIn,
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Entrance shape. `rise` is the site default. */
  preset?: keyof typeof PRESETS;
  delay?: number;
  as?: ElementType;
};

/** Single element that rises into view once. */
export function Reveal({
  children,
  className,
  preset = "rise",
  delay = 0,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as as "div"];

  return (
    <MotionTag
      data-reveal
      className={className}
      variants={PRESETS[preset]}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  step?: number;
  delay?: number;
  as?: ElementType;
};

/**
 * Releases its `RevealItem` children one after another.
 * Children must not carry their own `initial`/`whileInView`.
 */
export function RevealGroup({
  children,
  className,
  step = 0.08,
  delay = 0,
  as = "div",
}: RevealGroupProps) {
  const MotionTag = motion[as as "div"];

  return (
    <MotionTag
      className={className}
      variants={stagger(step, delay)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  children,
  className,
  preset = "rise",
  as = "div",
}: Omit<RevealProps, "delay">) {
  const MotionTag = motion[as as "div"];

  return (
    <MotionTag data-reveal className={className} variants={PRESETS[preset]}>
      {children}
    </MotionTag>
  );
}
