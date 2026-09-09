"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { AboutSection } from "@/components/site/AboutSection";
import { PHILOSOPHY, EXPERIENCE, GALLERY, type GalleryPhoto } from "@/lib/about";
import { clipUp, EASE_OUT_EXPO, inView, riseIn, stagger } from "@/lib/motion";
import { useParallax } from "@/hooks/useParallax";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AboutIntro() {
  const portrait = useParallax(36);
  const reduced = useReducedMotion();

  return (
    <AboutSection title="About Me" className="pt-[104px] lg:pt-[163px]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-8">
          <motion.div
            data-reveal
            variants={clipUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="relative aspect-900/767 w-full overflow-hidden rounded-3xl bg-well"
          >
            <motion.div
              ref={portrait.ref}
              style={reduced ? undefined : { y: portrait.y }}
              className="absolute inset-0"
            >
              <Image
                src="/img/about/portrait.jpg"
                alt="Md Sojib Miha"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 900px"
                className="scale-105 object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            data-reveal
            variants={riseIn}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="flex flex-col gap-0.5"
          >
            <p className="text-[clamp(1.15rem,1.25vw,24px)] leading-[1.334] font-medium text-ink">
              Md Sojib Miha
            </p>
            <p className="text-base leading-[1.4] text-muted">UI/UX Designer</p>
          </motion.div>
        </div>

        <div className="flex flex-col gap-3">
          <motion.h3
            data-reveal
            variants={riseIn}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="text-[clamp(1.4rem,1.77vw,34px)] leading-[1.235] font-medium tracking-[-1.44px] text-ink"
          >
            I design digital experiences that feel simple, purposeful, and easy to
            use from websites and SaaS products to mobile apps and eCommerce
            platforms.
          </motion.h3>

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="flex flex-col gap-6 text-base leading-6 text-muted"
          >
            <motion.p data-reveal variants={riseIn}>
              With 4+ years of experience in UI/UX design, I&apos;ve worked across
              different industries and helped turn complex ideas into clear
              intuitive experiences. My approach combines thoughtful UX, clean
              visual design, and a strong understanding of business goals.
            </motion.p>
            <motion.p data-reveal variants={riseIn}>
              I believe great design isn&apos;t about adding more. It&apos;s about
              removing what gets in the way and making every interaction feel
              natural.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </AboutSection>
  );
}

export function Philosophy() {
  return (
    <AboutSection title="Philosophy" caption="How I approach design">
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="grid gap-x-[26px] gap-y-14 sm:grid-cols-2"
      >
        {PHILOSOPHY.map((item) => (
          <motion.article
            key={item.title}
            data-reveal
            variants={riseIn}
            className="flex flex-col gap-6"
          >
            <h3 className="text-[clamp(1.3rem,1.87vw,36px)] leading-[1.223] font-medium tracking-[-1.44px] text-ink">
              {item.title}
            </h3>
            <p className="text-[clamp(1rem,1.04vw,20px)] leading-[1.4] text-muted">
              {item.body}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </AboutSection>
  );
}

export function Experience() {
  return (
    <AboutSection title="Experience" caption="Where I've been">
      <motion.ol
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="flex flex-col gap-6"
      >
        {EXPERIENCE.map((job, i) => (
          <motion.li key={job.role} data-reveal variants={riseIn} className="flex flex-col gap-6">
            {/* Figma rules a hairline between roles, not above the first */}
            {i > 0 && (
              <motion.span
                aria-hidden
                className="h-px w-full origin-left bg-line"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={inView}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              />
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <h3 className="text-[clamp(1.15rem,1.25vw,24px)] leading-[1.334] font-medium text-ink">
                  {job.role}
                </h3>
                <p className="text-[clamp(1rem,1.04vw,20px)] leading-[1.4] text-muted">
                  {job.company}
                </p>
              </div>
              <p className="text-base leading-6 text-muted">{job.period}</p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </AboutSection>
  );
}

function GalleryCard({ photo }: { photo: GalleryPhoto }) {
  return (
    <div className="mr-6 h-[460px] w-[372px] shrink-0 overflow-hidden rounded-2xl bg-white p-[5px]">
      <div className="relative h-full w-full overflow-hidden rounded-[14px]">
        <Image src={photo.image} alt="" fill sizes="372px" className="object-cover" />
      </div>
    </div>
  );
}

export function Gallery() {
  // Two copies back to back, same trick as the testimonials marquee: the
  // track slides exactly one copy's width so the loop restarts unseen.
  const track = [...GALLERY, ...GALLERY];

  return (
    <section
      aria-label="Behind the scenes"
      className="section-y w-full overflow-hidden"
    >
      <div className="edge-fade-x group flex w-full">
        <div
          style={{ "--marquee-duration": "90s" } as React.CSSProperties}
          className={cn(
            "marquee-track flex w-max",
            "group-hover:[animation-play-state:paused]",
          )}
        >
          {track.map((photo, i) => (
            <GalleryCard key={i} photo={photo} />
          ))}
        </div>
      </div>
    </section>
  );
}
