"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Counter } from "@/components/motion/Counter";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ArrowRight } from "@/components/ui/Icons";
import { useParallax } from "@/hooks/useParallax";

/* --- Shared scales. Locked to the Figma values at ≥1720, fluid below. --- */
const PAD = "p-[clamp(20px,2.44vw,41.951px)]";
const T48 = "text-[clamp(2rem,2.79vw,48px)] leading-[1.167] tracking-[-0.9509px]";
const T40 = "text-[clamp(1.6rem,2.33vw,40px)] leading-[1.2] tracking-[-0.839px]";
const T24 = "text-[clamp(1.1rem,1.4vw,24px)] leading-[1.334] tracking-[-0.2517px]";
const T20 = "text-[clamp(0.95rem,1.16vw,20px)] leading-[1.4] tracking-[-0.2237px]";

const CARD = "relative overflow-hidden rounded-bento";

const PROCESS = ["Discover & Define", "Design & Prototype", "Handoff & Launch"];
const GUARANTEES = ["Delivered on Time", "High-Quality Design", "Client Satisfaction"];

/** Lifts on hover — every bento tile shares the same response. */
const hover = {
  whileHover: { y: -6 },
  transition: { type: "spring" as const, stiffness: 260, damping: 24 },
};

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 19.5773 18.761" fill="currentColor" aria-hidden className={className}>
      <path d="M19.5261 7.08869C19.4633 6.89503 19.345 6.72407 19.1859 6.59704C19.0269 6.47 18.834 6.39249 18.6312 6.37411L12.9799 5.86104L10.7464 0.632065C10.5815 0.247893 10.2063 0 9.78867 0C9.37104 0 8.9957 0.247893 8.83185 0.632065L6.5984 5.86104L0.946143 6.37411C0.531763 6.41235 0.180896 6.69301 0.0512714 7.08869C-0.0118916 7.28253 -0.0168048 7.49063 0.0371404 7.68723C0.0910856 7.88383 0.201519 8.06029 0.354762 8.19475L4.62677 11.9406L3.36719 17.4884C3.27503 17.8963 3.43334 18.3182 3.77181 18.5628C3.94911 18.6918 4.16274 18.7612 4.38197 18.761C4.5699 18.761 4.7543 18.71 4.9155 18.6134L9.78867 15.6996L14.661 18.6134C14.8357 18.718 15.0374 18.7689 15.2409 18.7599C15.4443 18.7509 15.6407 18.6824 15.8056 18.5628C16.144 18.3182 16.3023 17.8963 16.2102 17.4884L14.9506 11.9407L19.2226 8.19478C19.3758 8.06033 19.4863 7.88387 19.5402 7.68727C19.5941 7.49067 19.5892 7.28256 19.5261 7.08873" />
    </svg>
  );
}

function FigmaGlyph({ className }: { className?: string }) {
  // Exported mark from the "Figma Expert" pill.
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

export function Bento() {
  const portrait = useParallax(40);
  const keyboard = useParallax(46);
  const bolt = useParallax(70);
  const publish = useParallax(56);

  return (
    <section id="about-snapshot" className="shell section-y">
      <RevealGroup step={0.1} className="flex flex-col gap-[27.967px]">
        {/* ================= Row 1 ================= */}
        <div className="grid gap-[27.967px] lg:h-[564.943px] lg:grid-cols-[635fr_277.5fr_277.5fr]">
          {/* ---- Orange profile tile ---- */}
          <RevealItem preset="card" className="h-full sm:col-span-2 lg:col-span-1">
            <motion.div
              {...hover}
              className={cn(CARD, "h-full min-h-[420px] lg:min-h-0")}
              data-cursor="hover"
            >
              <Image
                src="/img/bento-gradient.png"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 890px"
                className="scale-105 object-cover"
              />

              {/* Cut-out portrait, anchored bottom-right as in the design */}
              <motion.div
                ref={portrait.ref}
                style={{ y: portrait.y }}
                className="absolute right-0 bottom-0 h-[92.8%] w-[53.4%]"
              >
                <Image
                  src="/img/sojib-tablet.png"
                  alt="MD Sojib Miha holding a tablet"
                  fill
                  sizes="(max-width: 1024px) 55vw, 475px"
                  className="object-contain object-bottom"
                />
              </motion.div>

              <div
                className={cn(
                  "relative flex h-full flex-col justify-between gap-8 text-white",
                  PAD,
                )}
              >
                <div className="flex flex-col gap-[clamp(16px,1.95vw,33.561px)]">
                  <div className="flex flex-col gap-[8.39px]">
                    <p className={cn(T48, "font-semibold")}>MD Sojib Miha</p>
                    <p className={cn(T24, "font-medium")}>UI/UX Design</p>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="flex w-fit items-center gap-[8.39px] rounded-full bg-white/20 px-[13.984px] py-[11.187px] backdrop-blur-[2px]"
                  >
                    <FigmaGlyph className="h-[22.374px] w-[15.5552px] shrink-0" />
                    <span
                      className={cn(
                        "font-medium tracking-[-0.2237px] whitespace-nowrap",
                        "text-[clamp(1rem,1.3vw,22.374px)]",
                      )}
                    >
                      Figma Expert
                    </span>
                  </motion.div>
                </div>

                {/* Contact Me — white slab, matching the hero CTA anatomy */}
                <motion.a
                  href="#contact"
                  data-cursor="hover"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="group/cta flex w-fit items-center gap-[5.593px] rounded-[13.984px] border-[1.398px] border-line bg-white p-[8.39px]"
                >
                  <span
                    className={cn(
                      "px-[16.78px] py-[5.593px] font-medium whitespace-nowrap text-[#323745]",
                      T20,
                    )}
                  >
                    Contact Me
                  </span>
                  <span className="relative grid size-[39.154px] shrink-0 place-items-center overflow-hidden rounded-[11.187px] border-[1.398px] border-line bg-well text-ink">
                    <ArrowRight className="size-[22.374px] transition-transform duration-500 ease-out-expo group-hover/cta:translate-x-[42px]" />
                    <ArrowRight className="absolute size-[22.374px] -translate-x-[42px] transition-transform duration-500 ease-out-expo group-hover/cta:translate-x-0" />
                  </span>
                </motion.a>
              </div>
            </motion.div>
          </RevealItem>

          {/* ---- 3 steps ---- */}
          <RevealItem preset="card" className="h-full">
            <motion.div
              {...hover}
              className={cn(CARD, "card-wash flex h-full min-h-[380px] flex-col justify-between lg:min-h-0", PAD)}
            >
              {/* Stacked translucent plates drifting behind the copy */}
              <div
                aria-hidden
                className="pointer-events-none absolute top-[51%] left-[16%] h-[495px] w-[512px] opacity-80"
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="absolute size-[327.22px] rounded-[55.935px] bg-[rgba(255,110,19,0.06)]"
                    style={{ left: i * 30.765, top: i * 41.952 }}
                    initial={{ opacity: 0, x: -24, y: -24 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.1 + i * 0.07,
                      duration: 0.9,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                ))}
              </div>

              <h2 className={cn(T40, "relative font-medium text-ink")}>
                3 steps for
                <br />
                your success
              </h2>

              <RevealGroup step={0.1} className="relative flex flex-col gap-[11.187px]">
                {PROCESS.map((step) => (
                  <RevealItem key={step} className={cn(T20, "text-ink")}>
                    {step}
                  </RevealItem>
                ))}
              </RevealGroup>
            </motion.div>
          </RevealItem>

          {/* ---- 70+ projects ---- */}
          <RevealItem preset="card" className="h-full">
            <motion.div
              {...hover}
              className={cn(CARD, "card-wash flex h-full min-h-[380px] flex-col justify-between gap-8 lg:min-h-0", PAD)}
            >
              {/* Glowing app-icon tile */}
              <motion.div
                whileHover={{ rotate: -6, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 280, damping: 16 }}
                className="grid size-[64.325px] shrink-0 place-items-center overflow-hidden rounded-[13.984px] p-[8.39px] shadow-[0_0_0_4.195px_white,0_0.589px_1.768px_-0.583px_rgba(255,110,19,0.14),0_2.24px_6.72px_-1.165px_rgba(255,110,19,0.18),0_9.789px_29.366px_-1.748px_rgba(255,110,19,0.38)]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 50% 50%, #ff6e13 37%, #de5804 100%)",
                }}
              >
                <span className="relative size-[47.545px] overflow-hidden rounded-[2.797px]">
                  <Image
                    src="/img/figma-tile.jpg"
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
              </motion.div>

              <div className="flex flex-col gap-[16.78px]">
                <div className="flex flex-col gap-[5.593px]">
                  <p className={cn(T48, "font-semibold text-brand-bright")}>
                    <Counter to={70} suffix="+" />
                  </p>
                  <p className={cn(T24, "font-medium text-ink")}>Projects Complate</p>
                </div>

                <div className="h-[1.398px] w-full bg-linear-to-r from-[#cfcecc] to-[#f3f3f1]" />

                <RevealGroup step={0.09} className="flex flex-col gap-[13.984px]">
                  {GUARANTEES.map((item) => (
                    <RevealItem key={item} className={cn(T20, "text-ink")}>
                      {item}
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            </motion.div>
          </RevealItem>
        </div>

        {/* ================= Row 2 ================= */}
        <div className="grid gap-[27.967px] lg:h-[559.35px] lg:grid-cols-[277.5fr_277.5fr_635fr]">
          {/* ---- 24-hour support ---- */}
          <RevealItem preset="card" className="h-full">
            <motion.div
              {...hover}
              className={cn(CARD, "flex h-full min-h-[420px] flex-col justify-end bg-white lg:min-h-0", PAD)}
            >
              <motion.div
                ref={keyboard.ref}
                style={{ y: keyboard.y }}
                className="pointer-events-none absolute -top-[11%] -left-[0.3%] h-[61%] w-[121%]"
              >
                <Image
                  src="/img/bento-keyboard.png"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 472px"
                  className="object-contain object-left-top"
                />
              </motion.div>

              <div className="relative flex flex-col gap-[22.374px]">
                <h3 className={cn(T40, "font-medium text-ink")}>
                  24-Hour
                  <br />
                  Email Support
                </h3>
                <p className={cn(T20, "text-muted")}>
                  Reach out anytime, and get help within 24 hours.
                </p>
              </div>
            </motion.div>
          </RevealItem>

          {/* ---- 100% happy clients ---- */}
          <RevealItem preset="card" className="h-full">
            <motion.div
              {...hover}
              className={cn(CARD, "flex h-full min-h-[420px] flex-col justify-end gap-[22.374px] bg-black lg:min-h-0", PAD)}
            >
              <motion.div
                ref={bolt.ref}
                style={{ y: bolt.y }}
                className="pointer-events-none absolute -top-[18%] left-[17%] grid h-[83%] w-[119%] place-items-center"
              >
                <span className="block size-[89%] rotate-[25deg]">
                  <Image
                    src="/img/bento-bolt.png"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 80vw, 350px"
                    className="object-contain"
                  />
                </span>
              </motion.div>

              <div className="relative flex flex-col gap-[5.593px]">
                <p className={cn(T40, "font-medium text-white")}>
                  <Counter to={100} suffix="%" />
                </p>
                <p className={cn(T20, "text-white")}>Happy Clients</p>
              </div>

              <RevealGroup step={0.08} className="relative flex items-center gap-[8.39px]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <RevealItem key={i} preset="card">
                    <Star className="size-[19.577px] text-white" />
                  </RevealItem>
                ))}
              </RevealGroup>
            </motion.div>
          </RevealItem>

          {/* ---- Design and launch ---- */}
          <RevealItem preset="card" className="h-full sm:col-span-2 lg:col-span-1">
            <motion.div
              {...hover}
              className={cn(CARD, "h-full min-h-[480px] bg-black lg:min-h-0")}
              data-cursor="hover"
            >
              <motion.div
                ref={publish.ref}
                style={{ y: publish.y }}
                className="pointer-events-none absolute top-0 left-[27%] h-[71%] w-[73%]"
              >
                <Image
                  src="/img/bento-publish.png"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 650px"
                  className="object-contain object-top"
                />
              </motion.div>

              <div
                className={cn(
                  "absolute right-0 bottom-0 left-0 flex flex-col gap-[22.374px]",
                  PAD,
                )}
              >
                <h3 className={cn(T40, "max-w-[668px] font-medium text-white")}>
                  Design and launch
                  <br />
                  Digital Experiences with Confidence
                </h3>
                <p className={cn(T20, "max-w-[542px] text-[#cfcecc]")}>
                  A streamlined process to research design prototype and hand off
                  user-focused digital products.
                </p>
              </div>
            </motion.div>
          </RevealItem>
        </div>
      </RevealGroup>
    </section>
  );
}
