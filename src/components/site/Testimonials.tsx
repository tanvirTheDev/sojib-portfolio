"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  TESTIMONIALS,
  TESTIMONIAL_PHOTOS_AVAILABLE,
  type Testimonial,
} from "@/lib/testimonials";
import { Star } from "@/components/ui/Icons";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function Card({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="mr-6 flex h-[285px] w-[397px] shrink-0 flex-col justify-between overflow-hidden rounded-nav bg-white p-6">
      <div className="flex flex-col gap-3">
        <blockquote className="text-base leading-[1.3] tracking-[-0.16px] text-ink opacity-80">
          {testimonial.quote}
        </blockquote>
        <div className="flex gap-0 text-brand" aria-label="Rated 5 out of 5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5" />
          ))}
        </div>
      </div>

      <figcaption className="flex items-center gap-2.5">
        {TESTIMONIAL_PHOTOS_AVAILABLE ? (
          <span className="relative size-[60px] shrink-0 overflow-hidden rounded-[10px]">
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              fill
              sizes="60px"
              className="object-cover"
            />
          </span>
        ) : (
          <span
            aria-hidden
            className="grid size-[60px] shrink-0 place-items-center rounded-[10px] bg-well text-lg font-medium text-muted"
          >
            {initials(testimonial.name)}
          </span>
        )}

        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-lg leading-[1.3] font-medium tracking-[-0.18px] text-ink">
            {testimonial.name}
          </span>
          <span className="text-base leading-[1.3] tracking-[-0.16px] text-muted opacity-80">
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  // Two copies back to back: the track slides exactly one copy's width, so the
  // loop restarts on an identical frame and the seam is invisible.
  const track = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      className="section-y w-full overflow-hidden"
    >
      <div className="edge-fade-x group flex w-full">
        <div
          className={cn(
            "marquee-track flex w-max",
            "group-hover:[animation-play-state:paused]",
          )}
        >
          {track.map((testimonial, i) => (
            <Card key={`${testimonial.name}-${i}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
