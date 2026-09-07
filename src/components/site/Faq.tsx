"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { FAQS } from "@/lib/faqs";
import { SplitText } from "@/components/motion/SplitText";
import { EASE_OUT_EXPO, inView, riseIn, stagger } from "@/lib/motion";

/**
 * The toggle glyph. Figma draws a plus on every row; rotating it 45 degrees
 * turns it into the close mark, so open and closed share one shape.
 */
function PlusMark({ open }: { open: boolean }) {
  return (
    <motion.span
      aria-hidden
      animate={{ rotate: open ? 45 : 0 }}
      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
      className="relative grid size-8 shrink-0 place-items-center text-ink"
    >
      <span className="absolute h-[1.6px] w-4 rounded-full bg-current" />
      <span className="absolute h-4 w-[1.6px] rounded-full bg-current" />
    </motion.span>
  );
}

function FaqRow({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();

  return (
    <motion.li
      data-reveal
      variants={riseIn}
      className={cn(
        "rounded-nav border border-line bg-white transition-shadow duration-300",
        open ? "shadow-card" : "hover:shadow-nav",
      )}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          data-cursor="hover"
          className="flex w-full cursor-pointer items-center justify-between gap-6 p-6 text-left"
        >
          <span className="text-[clamp(1.05rem,1.4vw,24px)] leading-[1.334] font-medium tracking-[-0.9569px] text-ink">
            {question}
          </span>
          <PlusMark open={open} />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.42, ease: EASE_OUT_EXPO },
              opacity: { duration: 0.28 },
            }}
            className="overflow-hidden"
          >
            <p className="max-w-[805px] px-6 pb-6 text-[clamp(0.9rem,0.93vw,16px)] leading-[1.5] tracking-[-0.9569px] text-muted">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export function Faq() {
  // One panel at a time, with the first already open so the section does not
  // land as a stack of empty bars. Figma shows every answer expanded, but the
  // plus glyph on each row is the closed state — this is the accordion it implies.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="shell section-y">
      <div className="mx-auto w-full max-w-[1100px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <motion.span
            data-reveal
            variants={riseIn}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="inline-flex items-center justify-center rounded-chip border border-line bg-well p-2.5 text-base leading-[20.8px] tracking-[-0.16px] text-ink backdrop-blur-[12px]"
          >
            FAQs
          </motion.span>

          {/* Figma breaks after "Asked" — the box is 356px wide */}
          <SplitText
            as="h2"
            text="Frequently Asked Questions"
            step={0.05}
            className="max-w-[380px] text-[clamp(1.85rem,2.79vw,48px)] leading-[1.167] font-medium tracking-[-0.92px] text-ink"
          />
        </div>

        <motion.ul
          variants={stagger(0.07, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-15 flex flex-col gap-4 rounded-3xl bg-white p-6"
        >
          {FAQS.map((faq, i) => (
            <FaqRow
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
