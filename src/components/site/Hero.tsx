"use client";

import { SplitText } from "@/components/motion/SplitText";
import { TiltCard } from "@/components/motion/TiltCard";
import { Button } from "@/components/ui/Button";
import { SendIcon } from "@/components/ui/Icons";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { motion } from "motion/react";
import Image from "next/image";

const BIO =
  "I'm a product designer who works across web, SaaS, and mobile platforms. My focus is simple — create digital experiences that are intuitive, visually compelling, and grounded in real business goals. Whether it's a marketing website, a complex SaaS dashboard, or a mobile app, I believe good design should feel effortless to the user and deliver measurable value to the business.";

/** Headline size: locked to the Figma 66px at ≥1440, fluid below. */
const HEADLINE = "text-[clamp(2rem,4.6vw,66px)] font-semibold text-ink";

export function Hero() {
  return (
    <section id="home" className="shell pt-[104px] lg:pt-40.75">
      <div className="grid items-stretch gap-[23px] lg:grid-cols-[488fr_1209fr]">
        {/* ---------------- Profile card ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 56 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: 0.15 }}
          className="lg:min-h-[602.9px]"
        >
          <TiltCard max={6} className="h-full">
            <div className="h-full rounded-media bg-white p-[5.14px] shadow-card">
              <div className="card-wash flex h-full flex-col justify-center gap-[20.558px] rounded-[30.837px] border-[1.285px] border-line p-[25.698px]">
                {/* Portrait well */}
                <div className="relative aspect-[426/439] w-full overflow-hidden rounded-media bg-well">
                  <Image
                    src="/img/sojib-portrait.png"
                    alt="MD Sojib Miha"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 430px"
                    className="scale-[1.02] object-cover transition-transform duration-[1.2s] ease-out-expo hover:scale-105"
                  />
                </div>

                {/* Name + send */}
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="truncate text-[clamp(1.5rem,2vw,34px)] leading-[1.36] font-medium tracking-[-0.7709px] text-ink">
                      MD Sojib Miha
                    </p>
                    <p className="text-[clamp(1rem,1.2vw,20px)] leading-[1.5] font-medium tracking-[-0.2313px] text-muted">
                      UI/UX Designer
                    </p>
                  </div>

                  <motion.a
                    href="#contact"
                    aria-label="Send a message"
                    data-cursor="hover"
                    whileHover={{ scale: 1.06, rotate: -8 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    className="grid size-[58px] shrink-0 place-items-center rounded-full bg-white ring-[1.285px] ring-line-soft lg:size-[74.524px]"
                  >
                    <SendIcon className="size-[30px] text-[#666] lg:size-[38.5px]" />
                  </motion.a>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* ---------------- Headline card ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 56 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_OUT_EXPO }}
          className="card-wash flex flex-col rounded-shell p-[5.375px] drop-shadow-[0_0_9px_rgba(0,0,0,0.05)] lg:min-h-[602.9px]"
        >
          <div className="flex h-full flex-1 flex-col justify-end rounded-card border-[0.918px] border-line px-4 py-6 sm:px-6 lg:pt-[52.79px] lg:pb-4">
            <div className="flex flex-col gap-[clamp(20px,2.4vw,36.7px)]">
              <div className="flex flex-col gap-[clamp(16px,1.9vw,29.4px)]">
                {/* One heading for the whole statement; the runs inside are
                    split into words for the reveal. */}
                <h1 className="flex flex-col gap-[3.67px]">
                  {/* Line 1 — the 3D avatar chip sits between the two runs */}
                  <div className="flex flex-wrap items-end gap-x-[clamp(10px,1.4vw,22px)] gap-y-2">
                    <SplitText
                      as="span"
                      immediate
                      delay={0.35}
                      text="Hi, I'am"
                      className={`${HEADLINE} leading-[0.996]`}
                    />

                    <motion.span
                      initial={{ opacity: 0, scale: 0.5, rotate: -14 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{
                        delay: 0.62,
                        type: "spring",
                        stiffness: 260,
                        damping: 14,
                      }}
                      className="relative block size-[clamp(38px,4.5vw,73px)] shrink-0 overflow-hidden rounded-[clamp(8px,1vw,14.68px)] border-[2.753px] border-white shadow-[0_0_9.175px_rgba(0,0,0,0.1)]"
                    >
                      {/* Idle float so the chip never sits perfectly still */}
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 4.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="block size-full"
                      >
                        <Image
                          src="/img/avatar-chip.jpg"
                          alt=""
                          fill
                          sizes="73px"
                          className="object-cover"
                        />
                      </motion.span>
                    </motion.span>

                    <SplitText
                      as="span"
                      immediate
                      delay={0.45}
                      text="MD Sojib Miha"
                      className={`${HEADLINE} leading-[0.996]`}
                    />
                  </div>

                  {/* Line 2 — "Digital Products" carries the brand orange */}
                  <SplitText
                    as="span"
                    immediate
                    delay={0.6}
                    step={0.035}
                    text={[
                      { text: "I Design " },
                      { text: "Digital Products ", accent: true },
                      {
                        text: "That Look Better Work Smarter & Convert Better.",
                      },
                    ]}
                    className={`${HEADLINE} leading-[1.223] lg:w-full lg:max-w-[1179px]`}
                  />
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.9,
                    duration: 0.8,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="max-w-[786px] text-[clamp(1rem,1.15vw,20px)] leading-[1.54] text-muted"
                >
                  {BIO}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05, duration: 0.7, ease: EASE_OUT_EXPO }}
              >
                <Button href="/#contact">Get In Touch</Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
