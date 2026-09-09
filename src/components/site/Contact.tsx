"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { CONTACT } from "@/lib/nav";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/motion/SplitText";
import { inView, riseIn } from "@/lib/motion";

const FIELD =
  "w-full rounded-[14.333px] border-[1.433px] border-line bg-well p-[17.2px] " +
  "text-[clamp(1rem,1.04vw,20px)] leading-[1.4] text-ink placeholder:text-muted " +
  "outline-none transition-[border-color,box-shadow] duration-300 " +
  "focus-visible:border-brand focus-visible:shadow-[0_0_0_4px_rgba(225,99,9,0.12)]";

const LABEL =
  "text-[clamp(1rem,1.04vw,20px)] leading-[1.4] tracking-[-0.2007px] text-ink";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});

  /**
   * No backend is wired yet, so a submit composes the message in the visitor's
   * mail client addressed to Sojib. That genuinely delivers today; swapping in
   * a form service later only changes this handler.
   */
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Please enter a valid email address.";
    if (!message) next.message = "Please add a short message.";

    setErrors(next);
    if (Object.keys(next).length) return;

    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      `Project enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="shell section-y">
      <div className="flex flex-col items-center gap-[60px]">
        {/* ---- Heading ---- */}
        <div className="flex max-w-[450px] flex-col items-center gap-3 text-center">
          <motion.span
            data-reveal
            variants={riseIn}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="inline-flex items-center justify-center rounded-chip border border-line bg-well p-2.5 text-base leading-[20.8px] tracking-[-0.16px] text-ink backdrop-blur-[12px]"
          >
            Contact us
          </motion.span>

          <SplitText
            as="h2"
            text="Contact us"
            step={0.06}
            className="text-[clamp(1.85rem,2.5vw,48px)] leading-[1.167] font-medium tracking-[-0.92px] text-ink"
          />

          <motion.p
            data-reveal
            variants={riseIn}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            transition={{ delay: 0.15 }}
            className="text-[clamp(0.95rem,0.94vw,18px)] leading-[1.3] text-muted"
          >
            Helping businesses standout with brand identity packaging that
            captivates and converts effectively.
          </motion.p>
        </div>

        {/* ---- Two cards ---- */}
        <div className="grid w-full grid-cols-1 gap-[34.4px] lg:grid-cols-2">
          {/* Details */}
          <motion.div
            data-reveal
            variants={riseIn}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="rounded-[40.133px] bg-white p-[5.733px] drop-shadow-[0_0_10px_rgba(0,0,0,0.05)]"
          >
            <div className="card-wash flex h-full flex-col justify-between gap-12 rounded-[34.4px] border-[1.433px] border-line p-[clamp(24px,2.24vw,43px)]">
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4 text-ink">
                  <a
                    href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                    data-cursor="hover"
                    className="w-fit text-[clamp(1.4rem,1.94vw,37.267px)] leading-[1.2] transition-colors hover:text-brand"
                  >
                    {CONTACT.phone}
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    data-cursor="hover"
                    className="w-fit text-[clamp(1.35rem,2.08vw,40px)] leading-[1.2] font-semibold tracking-[-0.9747px] break-all transition-colors hover:text-brand"
                  >
                    {CONTACT.email}
                  </a>
                </div>

                <p className="text-[clamp(1.05rem,1.34vw,25.8px)] leading-[1.3] text-muted">
                  I&apos;m Sojib, a passionate UI/UX designer with a love for
                  creating visually stunning and user-friendly digital experiences.
                </p>
              </div>

              <Button href={CONTACT.calendly} size="2xl">
                Book a Free Call
              </Button>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            data-reveal
            variants={riseIn}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            transition={{ delay: 0.1 }}
            className="rounded-[40.133px] bg-white p-[5.733px] drop-shadow-[0_0_10px_rgba(0,0,0,0.05)]"
          >
            <div className="card-wash flex h-full flex-col justify-center gap-[43px] rounded-[34.4px] border-[1.433px] border-line p-[clamp(24px,2.24vw,43px)]">
              <div className="flex flex-col gap-[17.2px]">
                <h3 className="text-[clamp(1.4rem,1.67vw,32px)] leading-[1.25] font-medium tracking-[-0.2867px] text-ink">
                  Send Us a Message
                </h3>
                <p className="text-[clamp(1rem,1.04vw,20px)] leading-[1.4] tracking-[-0.2293px] text-muted">
                  Use our convenient contact form to reach out with questions,
                  feedback, or collaboration inquiries.
                </p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  data-cursor="hover"
                  className="w-fit text-[clamp(1rem,1.04vw,20px)] leading-[1.4] font-medium tracking-[-0.2293px] text-ink transition-colors hover:text-brand"
                >
                  Email : {CONTACT.email}
                </a>
              </div>

              <form noValidate onSubmit={onSubmit} className="flex flex-col gap-[17.2px]">
                <div className="flex flex-col gap-[8.6px]">
                  <label htmlFor="name" className={LABEL}>
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={FIELD}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="text-sm text-brand">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-[8.6px]">
                  <label htmlFor="email" className={LABEL}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={FIELD}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="text-sm text-brand">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-[8.6px]">
                  <label htmlFor="message" className={LABEL}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Write your message…"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={cn(FIELD, "h-[143.333px] resize-none")}
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="text-sm text-brand">
                      {errors.message}
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  data-cursor="hover"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="h-[57.333px] w-full cursor-pointer rounded-[14px] bg-black text-[clamp(1rem,1.04vw,20px)] font-medium tracking-[-0.2293px] text-white shadow-cta"
                >
                  Submit
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
