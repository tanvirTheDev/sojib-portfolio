"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Fragment } from "react";
import { CONTACT, SOCIALS, SOCIAL_ICONS_AVAILABLE, type Social } from "@/lib/nav";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/motion/SplitText";
import { inView, riseIn } from "@/lib/motion";
import { useParallax } from "@/hooks/useParallax";

function SocialMark({ social }: { social: Social }) {
  const inner = SOCIAL_ICONS_AVAILABLE ? (
    <Image
      src={`/icons/social-${social.label.toLowerCase()}.svg`}
      alt=""
      width={52}
      height={52}
      className="size-[clamp(32px,2.71vw,52.121px)]"
    />
  ) : (
    <span
      aria-hidden
      className="grid size-[clamp(32px,2.71vw,52.121px)] place-items-center rounded-[10px] bg-well text-base font-medium text-muted"
    >
      {social.label[0]}
    </span>
  );

  const content = (
    <motion.span
      whileHover={{ y: -4, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 16 }}
      className="block"
    >
      {inner}
    </motion.span>
  );

  // Without a destination this stays a mark, not a link that goes nowhere.
  return social.url ? (
    <a
      href={social.url}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={social.label}
      data-cursor="hover"
    >
      {content}
    </a>
  ) : (
    <span role="img" aria-label={social.label}>
      {content}
    </span>
  );
}

export function Footer() {
  const wordmark = useParallax(60);

  return (
    <footer className="shell section-y pb-0">
      <div className="card-wash flex flex-col items-center justify-center gap-[43.434px] rounded-[34.747px] border-[2.172px] border-line p-[clamp(32px,5.2vw,100px)]">
        <div className="flex w-full max-w-[1303px] flex-col items-center gap-[clamp(40px,3.73vw,71.667px)]">
          <div className="flex flex-col items-center gap-[26.061px] text-center">
            <SplitText
              as="h2"
              text="Let's Build Something Great"
              step={0.05}
              className="text-[clamp(2rem,5.1vw,98px)] leading-[1.082] font-medium tracking-[-1.998px] text-ink"
            />
            <p className="max-w-[951px] text-[clamp(1.05rem,2.08vw,40px)] leading-[1.2] text-muted">
              Have a project in mind? Let&apos;s turn your idea into a great
              digital experience.
            </p>
          </div>

          <div className="flex flex-col items-center gap-[clamp(40px,4.41vw,84.697px)]">
            <Button href="/#contact" size="3xl">
              Start a Project
            </Button>

            <div className="flex flex-col items-center gap-[clamp(32px,3.39vw,65.152px)]">
              <motion.div
                data-reveal
                variants={riseIn}
                initial="hidden"
                whileInView="show"
                viewport={inView}
                className="flex items-center gap-[clamp(24px,3.62vw,69.495px)]"
              >
                {SOCIALS.map((social, i) => (
                  <Fragment key={social.label}>
                    {i > 0 && (
                      <span
                        aria-hidden
                        className="h-[clamp(36px,3.39vw,65.152px)] w-[4.343px] shrink-0 bg-line"
                      />
                    )}
                    <SocialMark social={social} />
                  </Fragment>
                ))}
              </motion.div>

              <a
                href={`mailto:${CONTACT.email}`}
                data-cursor="hover"
                className="text-[clamp(1.05rem,2.08vw,40px)] leading-[1.2] break-all text-muted transition-colors hover:text-brand"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized wordmark, drifting as the page bottoms out */}
      <div ref={wordmark.ref} className="overflow-hidden">
        <motion.p
          aria-hidden
          style={{ y: wordmark.y }}
          className="text-center text-[clamp(3rem,12.58vw,241.52px)] leading-[1.082] font-extrabold tracking-[-4.924px] text-[rgba(157,157,157,0.1)] select-none"
        >
          SOJIBRAHMAN
        </motion.p>
      </div>
    </footer>
  );
}
