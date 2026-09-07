"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { PLANS, type Plan } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/motion/SplitText";
import { EASE_OUT_EXPO, inView, riseIn, stagger } from "@/lib/motion";

/** Tick beside each included feature. */
function Check({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const dark = plan.featured;

  return (
    <motion.article
      data-reveal
      variants={{
        hidden: { opacity: 0, y: 56 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.9, ease: EASE_OUT_EXPO },
        },
      }}
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 250, damping: 24 }}
      className={cn(
        "flex flex-col rounded-[32px] p-[33px]",
        dark
          ? "bg-[#212121] text-white shadow-[0_28px_60px_-30px_rgba(0,0,0,0.55)]"
          : "card-wash text-ink",
      )}
    >
      {/* --- Plan head --- */}
      <div className="flex flex-col gap-[16.125px]">
        <p
          className={cn(
            "text-[clamp(1.05rem,1.12vw,21.5px)] leading-[1.3] font-medium tracking-[-0.215px]",
            dark ? "text-white" : "text-ink",
          )}
        >
          {plan.name}
        </p>

        <div className="flex flex-col gap-[21.5px]">
          <p
            className={cn(
              "font-semibold tracking-[-0.9137px]",
              dark ? "text-white" : "text-ink",
            )}
          >
            <span className="text-[clamp(2.1rem,2.38vw,45.688px)] leading-[1.4]">
              {plan.price}
            </span>{" "}
            <span className="text-[clamp(0.95rem,0.98vw,18.813px)] font-normal">
              Starting
            </span>
          </p>

          <p
            className={cn(
              "max-w-[469px] text-[clamp(0.95rem,0.94vw,18px)] leading-[1.445] tracking-[-0.1881px]",
              dark ? "text-white" : "text-muted",
            )}
          >
            {plan.description}
          </p>
        </div>

        <Button href="/#contact" size="xl" variant={dark ? "light" : "primary"}>
          Get In Touch
        </Button>
      </div>

      {/* --- Features --- */}
      <div className="mt-[43px] flex flex-col gap-[32.25px]">
        <p
          className={cn(
            "text-[clamp(1.05rem,1.12vw,21.5px)] leading-[1.3] font-medium tracking-[-0.215px]",
            dark ? "text-white" : "text-ink",
          )}
        >
          Features included:
        </p>

        <motion.ul
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="flex flex-col gap-[21.5px]"
        >
          {plan.features.map((feature) => (
            <motion.li
              key={feature}
              data-reveal
              variants={riseIn}
              className="flex items-center gap-[6.719px]"
            >
              <Check
                className={cn(
                  "size-[18.813px] shrink-0",
                  dark ? "text-white" : "text-muted",
                )}
              />
              <span
                className={cn(
                  "text-[clamp(0.95rem,0.94vw,18px)] leading-[1.445] tracking-[-0.1881px]",
                  dark ? "text-white" : "text-muted",
                )}
              >
                {feature}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.article>
  );
}

export function Pricing() {
  return (
    // Full-bleed: this section spans the whole 1920 frame on its own ground,
    // unlike every other section which sits inside the 1720 column.
    <section id="pricing" className="mt-[clamp(56px,5.2vw,100px)] w-full bg-[#e3e3e3]">
      <div className="mx-auto w-full max-w-[1678px] px-[clamp(20px,6.3vw,121px)] py-[clamp(56px,5.2vw,100px)]">
        <div className="flex flex-col items-center gap-[16.125px] text-center">
          <motion.span
            data-reveal
            variants={riseIn}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className={cn(
              "inline-flex items-center justify-center rounded-[10.75px] border-[1.344px] border-line bg-well p-[13.438px] backdrop-blur-[16.125px]",
              "text-[clamp(1rem,1.12vw,21.5px)] leading-[1.3] tracking-[-0.215px] text-ink",
            )}
          >
            Pricing
          </motion.span>

          <SplitText
            as="h2"
            text="Pricing Plans"
            step={0.06}
            className="text-[clamp(1.85rem,2.5vw,48px)] leading-[1.167] font-medium tracking-[-1.2363px] text-black"
          />
        </div>

        <motion.div
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-[19px] grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
