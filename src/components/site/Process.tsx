"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import {
  PROCESS_ART_AVAILABLE,
  PROCESS_STEPS,
  type ProcessStep,
} from "@/lib/process";
import { SplitText } from "@/components/motion/SplitText";
import { EASE_OUT_EXPO, inView, riseIn } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ProcessArrow } from "@/components/site/ProcessArrow";

function StepCard({
  step,
  progress,
}: {
  step: ProcessStep;
  /** 0 while the section is still below the fold, 1 once it is settled. */
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const reduced = useReducedMotion();

  // The headline move: cards arrive leaning and straighten as you scroll.
  const rotate = useTransform(progress, [0, 0.55], [step.tilt, 0]);
  const y = useTransform(progress, [0, 0.55], [step.tilt === 0 ? 0 : 26, 0]);

  return (
    <motion.article
      data-reveal
      style={reduced ? undefined : { rotate, y }}
      variants={{
        hidden: { opacity: 0, y: 70 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 1, ease: EASE_OUT_EXPO },
        },
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 240, damping: 24 }}
      className={cn(
        "rounded-[31.896px] bg-white p-[6.379px] drop-shadow-[0_0_11px_rgba(0,0,0,0.05)]",
        // The middle card is shorter and sits lower, exactly as drawn.
        step.tilt === 0 ? "lg:mt-[57px] lg:h-[603px]" : "lg:h-[660px]",
      )}
    >
      <div className="card-wash relative flex h-full flex-col justify-center overflow-hidden rounded-[25.517px] border-[1.595px] border-line p-8">
        {/* Faint mark behind the copy */}
        {PROCESS_ART_AVAILABLE && (
          <div className="pointer-events-none absolute top-[40%] left-[41%] aspect-square w-[55%] opacity-25">
            <Image
              src={step.image}
              alt=""
              fill
              sizes="256px"
              className="object-contain"
            />
          </div>
        )}

        <div className="relative flex flex-col gap-4">
          <p className="text-[clamp(1.5rem,1.86vw,32px)] leading-[1.55] font-semibold text-ink">
            {step.number}
          </p>
          <h3 className="max-w-[288.66px] text-[clamp(1.75rem,2.79vw,48px)] leading-[1.167] font-medium tracking-[-0.9569px] text-ink">
            {step.title}
          </h3>
        </div>

        {/* Figma reserves 207px of breathing room between title and copy */}
        <div className="h-[clamp(80px,12vw,207px)] shrink-0" />

        <p className="relative text-[clamp(1rem,1.4vw,24px)] leading-[1.334] tracking-[-0.2552px] text-muted opacity-70">
          {step.description}
        </p>
      </div>
    </motion.article>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);

  // Drives the straightening. The window is deliberately short so the cards
  // are upright well before they leave the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  return (
    <section id="process" className="shell section-y">
      <div className="flex flex-col items-center gap-[19.138px] text-center">
        <motion.span
          data-reveal
          variants={riseIn}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className={cn(
            "inline-flex items-center justify-center rounded-[12.758px] border-[1.595px] border-line bg-well p-4 backdrop-blur-[19.138px]",
            "text-[clamp(1.05rem,1.48vw,25.517px)] leading-[1.3] tracking-[-0.2552px] text-ink",
          )}
        >
          How it works
        </motion.span>

        <SplitText
          as="h2"
          text="Here's what working together looks like"
          step={0.045}
          className="max-w-[610px] text-[clamp(1.85rem,2.79vw,48px)] leading-[1.167] font-medium tracking-[-1.4672px] text-ink"
        />
      </div>

      {/* The arrows are positioned against this box, so it owns the ratio */}
      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        variants={{ show: { transition: { staggerChildren: 0.14 } } }}
        className="relative mt-[60px] grid items-start gap-8 lg:grid-cols-3 lg:gap-[51px]"
      >
        {PROCESS_STEPS.map((step) => (
          <StepCard key={step.number} step={step} progress={scrollYProgress} />
        ))}

        {/* Hand-drawn connectors, drawn on as the section arrives */}
        {PROCESS_ART_AVAILABLE && (
          <>
            <ProcessArrow
              variant="top"
              className="pointer-events-none absolute -top-[70px] left-[26.8%] hidden w-[131px] lg:block"
            />
            <ProcessArrow
              variant="bottom"
              className="pointer-events-none absolute -bottom-[74px] left-[61.4%] hidden w-[143px] lg:block"
            />
          </>
        )}
      </motion.div>
    </section>
  );
}
