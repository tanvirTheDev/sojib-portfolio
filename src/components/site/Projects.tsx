"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { PROJECTS, type Project } from "@/lib/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Magnetic } from "@/components/motion/Magnetic";
import { clipUp, EASE_OUT_EXPO, inView, stagger } from "@/lib/motion";

/** The ↗ glyph on each card, and again on the View All button. */
function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M4.5 19.5L19.5 4.5M19.5 15.75V4.5H8.25" />
    </svg>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const card = (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 56 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.9, ease: EASE_OUT_EXPO },
        },
      }}
      // No initial/whileInView here: the grid parent owns the stagger, and
      // declaring them would make each card trigger independently.
      whileHover="hover"
      data-reveal
      data-cursor="view"
      data-cursor-label="View"
      className="group/card flex flex-col gap-4 drop-shadow-[0_0_9px_rgba(0,0,0,0.05)]"
    >
      {/* Media plate — 14/12 padding around a 24px-radius image, per Figma */}
      <motion.div
        variants={{ hover: { y: -8 } }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
        className="flex aspect-846/720 items-center justify-center rounded-bento border border-line bg-white px-3.5 py-3"
      >
        <div className="relative h-full w-full overflow-hidden rounded-3xl">
          <motion.div
            // The image uncovers itself rather than fading — reads richer
            // against the flat card, and the scale settles as it lands.
            variants={clipUp}
            className="absolute inset-0"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 822px"
              className="object-cover transition-transform duration-900 ease-out-expo group-hover/card:scale-[1.06]"
              // The first row is close enough to the fold to matter for LCP.
              priority={index < 2}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Label bar */}
      <motion.div
        variants={{ hover: { y: -8 } }}
        transition={{ type: "spring", stiffness: 240, damping: 24, delay: 0.03 }}
        className="flex items-center justify-between rounded-xl border border-line bg-white p-4"
      >
        <p
          className={cn(
            "font-medium tracking-[-0.8px] text-ink",
            "text-[clamp(1.05rem,1.4vw,24px)] leading-tight",
          )}
        >
          {project.title}
        </p>
        <span className="grid size-6 shrink-0 place-items-center text-ink">
          <ArrowUpRight className="size-6 transition-transform duration-500 ease-out-expo group-hover/card:rotate-45" />
        </span>
      </motion.div>
    </motion.div>
  );

  if (!project.href) return card;

  // Every card currently points out to Dribbble rather than an in-app
  // case-study route — external, so it needs its own tab and rel hardening.
  const isExternal = /^https?:\/\//.test(project.href);

  return (
    <Link
      href={project.href}
      className="block"
      {...(isExternal && { target: "_blank", rel: "noreferrer noopener" })}
    >
      {card}
    </Link>
  );
}

export function Projects() {
  return (
    <section id="projects" className="shell section-y">
      <SectionHeading eyebrow="My Projects" title="My Latest Projects" />

      <motion.div
        variants={stagger(0.12, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mt-15 grid gap-x-[27.87px] gap-y-6 lg:grid-cols-2"
      >
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </motion.div>

      <div className="mt-15 flex justify-center">
        <Magnetic>
          <Link
            href="https://dribbble.com/showfill"
            target="_blank"
            rel="noreferrer noopener"
            data-cursor="hover"
            className={cn(
              "group/all relative inline-flex items-center justify-center gap-[14.141px] overflow-hidden rounded-[11.313px] bg-white",
              "px-[28.282px] py-[14.141px] font-medium tracking-[-0.2263px] text-ink",
              "text-[clamp(0.95rem,1.16vw,20px)] leading-7",
              "ring-[1.414px] ring-line ring-offset-[2.828px] ring-offset-line-soft",
              "shadow-[inset_0_-1.414px_5.656px_rgba(0,0,0,0.15)]",
              "transition-shadow duration-300 hover:shadow-[inset_0_-1.414px_5.656px_rgba(0,0,0,0.15),0_10px_24px_-12px_rgba(0,0,0,0.45)]",
            )}
          >
            View All Projects
            <span className="relative grid size-[28.282px] shrink-0 place-items-center overflow-hidden">
              <ArrowUpRight className="size-[28.282px] transition-transform duration-500 ease-out-expo group-hover/all:translate-x-10 group-hover/all:-translate-y-10" />
              <ArrowUpRight className="absolute size-[28.282px] -translate-x-10 translate-y-10 transition-transform duration-500 ease-out-expo group-hover/all:translate-x-0 group-hover/all:translate-y-0" />
            </span>
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
