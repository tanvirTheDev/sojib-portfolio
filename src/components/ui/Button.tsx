"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "@/components/ui/Icons";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "primary" | "light" | "outline";
type Size = "md" | "lg" | "xl" | "2xl" | "3xl";

const SHELL: Record<Variant, string> = {
  // Figma: bg #000, radius 10, h 64, inner padding 6
  primary: "bg-black text-white shadow-cta",
  // Used on the orange bento card — white chip on a saturated ground
  light: "bg-white text-ink ring-[1.344px] ring-line",
  outline: "bg-white text-ink ring-1 ring-line shadow-nav",
};

/**
 * Figma uses three CTA sizes: 64px in the hero, 44px inside service cards,
 * and a 59.125px one in Pricing (that whole section is scaled 1.34375x).
 */
/**
 * min-w is a Figma-exact floor, but a hard px minimum on a full-width mobile
 * button forces it wider than its container. `min-w-0` below `sm` lets it
 * shrink to content; the real minimum only applies once there's room for it.
 */
const SIZE: Record<Size, { shell: string; badge: string; icon: string }> = {
  lg: { shell: "h-16 min-w-0 sm:min-w-42.5 pl-5 text-base", badge: "size-7 rounded-chip", icon: "size-4" },
  md: { shell: "h-11 min-w-0 sm:min-w-40 pl-[18.5px] text-base", badge: "size-7 rounded-chip", icon: "size-4" },
  xl: {
    shell: "h-[59.125px] min-w-0 sm:min-w-[215px] pl-[16.125px] text-[21.5px] tracking-[-0.215px]",
    badge: "size-[37.625px] rounded-[10.75px]",
    icon: "size-[21.5px]",
  },
  "2xl": {
    shell:
      "h-[69.942px] min-w-0 sm:min-w-[269.915px] pl-[17.2px] text-[clamp(1.05rem,1.19vw,22.933px)] tracking-[-0.2293px]",
    badge: "size-[40.133px] rounded-[11.467px]",
    icon: "size-[22.933px]",
  },
  "3xl": {
    shell:
      "h-[clamp(64px,5.52vw,105.973px)] min-w-0 sm:min-w-[clamp(240px,21.3vw,408.961px)] pl-[21.717px] text-[clamp(1.15rem,1.77vw,34px)] tracking-[-0.3475px] gap-[26.061px]",
    badge: "size-[clamp(40px,3.17vw,60.808px)] rounded-[17.374px]",
    icon: "size-[clamp(22px,1.81vw,34.747px)]",
  },
};

const BADGE: Record<Variant, string> = {
  primary: "bg-[#212121] text-white ring-1 ring-[#666]",
  light: "bg-well text-ink ring-[1.344px] ring-line",
  outline: "bg-ink text-white",
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  /** Trailing arrow badge, as drawn in the design. */
  withArrow?: boolean;
  className?: string;
  magnetic?: boolean;
  block?: boolean;
} & Omit<ComponentProps<"button">, "ref" | "children" | "className">;

/**
 * The single CTA used across the site. The label sits on a black slab with a
 * bordered arrow badge; on hover a sheen sweeps across and the badge nudges
 * forward, so the whole control reads as "this goes somewhere".
 */
export function Button({
  children,
  href,
  variant = "primary",
  size = "lg",
  withArrow = true,
  className,
  magnetic = true,
  block = false,
  ...rest
}: ButtonProps) {
  const content = (
    <motion.span
      className={cn(
        "group/btn relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-btn p-1.5",
        "font-medium tracking-[-0.16px]",
        SIZE[size].shell,
        block ? "w-full" : "w-fit",
        SHELL[variant],
        className,
      )}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
    >
      {/* Sheen — a light band that crosses the slab on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 translate-x-[-120%] bg-linear-to-r from-transparent via-white/22 to-transparent transition-transform duration-700 ease-out-expo group-hover/btn:translate-x-[120%]"
      />

      <span className={cn("whitespace-nowrap", block && "flex-1 text-center")}>
        {children}
      </span>

      {withArrow && (
        <span
          className={cn(
            "relative grid shrink-0 place-items-center overflow-hidden transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0.5",
            SIZE[size].badge,
            BADGE[variant],
          )}
        >
          {/* Two arrows: the first leaves, the second arrives. */}
          <ArrowRight className={cn(SIZE[size].icon, "transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-10")} />
          <ArrowRight className={cn(SIZE[size].icon, "absolute -translate-x-10 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0")} />
        </span>
      )}
    </motion.span>
  );

  const shellClass = cn("inline-flex", block && "w-full");
  const isExternal = href ? /^https?:\/\//.test(href) : false;

  const inner = href ? (
    <Link
      href={href}
      className={shellClass}
      data-cursor="hover"
      {...(isExternal && { target: "_blank", rel: "noreferrer noopener" })}
    >
      {content}
    </Link>
  ) : (
    <button type="button" className={shellClass} data-cursor="hover" {...rest}>
      {content}
    </button>
  );

  if (!magnetic) return inner;

  return <Magnetic className={cn("inline-flex", block && "w-full")}>{inner}</Magnetic>;
}
