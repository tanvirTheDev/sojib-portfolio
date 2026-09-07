"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { SERVICES, TOOLS, type Service } from "@/lib/services";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/motion/SplitText";
import { EASE_OUT_EXPO, inView, riseIn, stagger } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** The white-on-black Figma mark in each card's icon tile. */
function FigmaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 15.5552 22.374"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M13.6617 7.68669C14.8014 6.93768 15.5552 5.64812 15.5552 4.18595C15.5552 1.87775 13.677 0 11.3688 0H4.18638C1.87819 0 0 1.87775 0 4.18595C0 5.64812 0.753811 6.93768 1.89349 7.68669C0.753811 8.43525 0 9.72482 0 11.187C0 12.6492 0.753811 13.9387 1.89349 14.6877C0.753811 15.4359 0 16.7259 0 18.188C0 20.4962 1.88824 22.374 4.20867 22.374C6.55444 22.374 8.46322 20.4757 8.46322 18.1426V14.2822C9.20698 14.96 10.195 15.3729 11.2779 15.3729H11.3688C13.677 15.3729 15.5552 13.4952 15.5552 11.187C15.5552 9.72482 14.8014 8.43525 13.6617 7.68669ZM8.46322 1.37128H11.3688C12.921 1.37128 14.1839 2.63375 14.1839 4.18595C14.1839 5.73814 12.921 7.00105 11.3688 7.00105H8.46322V1.37128ZM1.37128 4.18595C1.37128 2.63375 2.63419 1.37128 4.18638 1.37128H7.09194V7.00105H4.18638C2.63419 7.00105 1.37128 5.73814 1.37128 4.18595ZM1.37128 11.187C1.37128 9.6348 2.63419 8.37233 4.18638 8.37233H7.09194V14.0021H4.16847C2.62457 13.9925 1.37128 12.7331 1.37128 11.187ZM7.09194 18.1426C7.09194 19.7197 5.79845 21.0027 4.20867 21.0027C2.64424 21.0027 1.37128 19.7402 1.37128 18.188C1.37128 16.6358 2.63419 15.3729 4.18638 15.3729H7.09194V18.1426ZM11.3688 14.0021H11.2779C9.72569 14.0021 8.46322 12.7392 8.46322 11.187C8.46322 9.6348 9.72569 8.37233 11.2779 8.37233H11.3688C12.921 8.37233 14.1839 9.6348 14.1839 11.187C14.1839 12.7392 12.921 14.0021 11.3688 14.0021Z" />
      <path d="M4.18589 14.001C4.17977 14.001 4.17409 14.001 4.16797 14.0014H7.09144V14.001H4.18589Z" />
    </svg>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Cards settle as they arrive and ease back as they leave, so the column
  // reads as a stack being dealt rather than four independent boxes.
  const scale = useTransform(scrollYProgress, [0, 0.28, 0.75, 1], [0.94, 1, 1, 0.97]);
  const collageY = useTransform(scrollYProgress, [0, 1], [26, -26]);

  return (
    <motion.article
      ref={ref}
      data-reveal
      style={reduced ? undefined : { scale }}
      variants={{
        hidden: { opacity: 0, y: 64 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.9, ease: EASE_OUT_EXPO },
        },
      }}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      whileHover="hover"
      className="group/svc rounded-bento bg-white p-[19px] drop-shadow-[0_0_7px_rgba(0,0,0,0.05)]"
    >
      <div className="card-wash flex flex-col items-stretch gap-11 rounded-3xl border border-line p-6 lg:flex-row lg:items-end">
        {/* Copy */}
        <div className="flex min-w-0 flex-col gap-8 lg:shrink lg:basis-[480px]">
          <div className="flex flex-col gap-6">
            {/* Icon tile — radial black gradient with a white ring, per Figma */}
            <motion.span
              variants={{ hover: { rotate: -8, scale: 1.06 } }}
              transition={{ type: "spring", stiffness: 280, damping: 16 }}
              className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-[10px] p-1.5 text-white shadow-[0_0_0_3px_white,0_0.422px_1.265px_-0.417px_rgba(0,0,0,0.09),0_1.602px_4.806px_-0.833px_rgba(0,0,0,0.12),0_7px_21px_-1.25px_rgba(0,0,0,0.24)]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, #000 37%, #232323 69%, #454545 100%)",
              }}
            >
              <FigmaMark className="h-6 w-[16.7px]" />
            </motion.span>

            <div className="flex flex-col gap-4">
              <h3 className="text-[clamp(1.4rem,1.75vw,30px)] leading-[1.2] font-medium tracking-[-0.6px] text-ink">
                {service.title}
              </h3>
              <p className="text-[clamp(0.9rem,0.93vw,16px)] leading-[1.3] tracking-[-0.16px] text-muted">
                {service.description}
              </p>
            </div>
          </div>

          <Button href="/#contact" size="md">
            Get In Touch
          </Button>
        </div>

        {/* Collage — exported flat from Figma, so the tiling matches per card */}
        <div className="relative aspect-375/303 w-full min-w-0 overflow-hidden bg-[#f4f4f4] lg:w-auto lg:shrink lg:basis-[375px]">
          <motion.div
            style={reduced ? undefined : { y: collageY }}
            className="absolute inset-0"
          >
            <Image
              src={service.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 92vw, 375px"
              className="object-cover transition-transform duration-900 ease-out-expo group-hover/svc:scale-[1.04]"
              priority={index === 0}
            />
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export function Services() {
  return (
    <section id="services" className="shell section-y">
      <div className="grid gap-12 lg:grid-cols-[583fr_987fr] lg:gap-x-[150px]">
        {/* ---- Sticky intro ---- */}
        <div className="lg:sticky lg:top-[160px] lg:self-start">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <motion.span
                data-reveal
                variants={riseIn}
                initial="hidden"
                whileInView="show"
                viewport={inView}
                className="inline-flex w-fit items-center justify-center rounded-chip border border-line bg-well px-2.5 py-2.5 text-base leading-[20.8px] tracking-[-0.16px] text-ink backdrop-blur-[12px]"
              >
                Services
              </motion.span>

              {/* Figma sets this line to nowrap, so it overflows its 583px
                  column and clips. Allowed to wrap here instead. */}
              <SplitText
                as="h2"
                text="Services that supercharge your business."
                step={0.05}
                className="text-[clamp(1.85rem,2.79vw,48px)] leading-[1.167] font-medium tracking-[-0.92px] text-ink"
              />

              <motion.p
                data-reveal
                variants={riseIn}
                initial="hidden"
                whileInView="show"
                viewport={inView}
                transition={{ delay: 0.15 }}
                className="max-w-[583px] text-[clamp(0.95rem,1.05vw,18px)] leading-[1.3] text-muted opacity-90"
              >
                Helping businesses standout with brand identity packaging that
                captivates and converts effectively.
              </motion.p>
            </div>

            <motion.ul
              variants={stagger(0.09, 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="flex flex-wrap items-center gap-4 lg:gap-8"
            >
              {TOOLS.map((tool) => (
                <motion.li
                  key={tool.label}
                  data-reveal
                  variants={riseIn}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={cn(
                    "flex h-14 items-center gap-2 rounded-xl border border-line bg-white px-[18px]",
                    "text-base leading-[20.8px] tracking-[-0.16px] text-[#666]",
                  )}
                >
                  <Image src={tool.icon} alt="" width={16} height={16} className="size-4" />
                  {tool.label}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>

        {/* ---- Scrolling cards ---- */}
        <div className="flex flex-col gap-12">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
