export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Portrait from Figma. See TESTIMONIAL_PHOTOS_AVAILABLE below. */
  image: string;
};

/**
 * Figma's asset CDN was returning 202 for every export while this section was
 * built, so the six portraits are not in the repo. Until they are, each card
 * shows a monogram tile. Download the files to the paths below and flip this
 * to true — nothing else changes.
 */
export const TESTIMONIAL_PHOTOS_AVAILABLE = false;

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "“Sojib understood exactly what we needed and turned our ideas into a clean, modern interface. The final design exceeded our expectations.”",
    name: "Amanda Zhou",
    role: "Brand Owner, MIYU",
    image: "/img/testimonials/amanda-zhou.png",
  },
  {
    quote:
      "“Great communication, fast delivery, and strong attention to detail. Sojib made the whole design process simple and smooth.”",
    name: "Daniel Carter",
    role: "Startup Founder",
    image: "/img/testimonials/daniel-carter.png",
  },
  {
    quote:
      "“The dashboard design was clean, intuitive, and much easier to use. He understood both our users and business goals.”",
    name: "Michael Lee",
    role: "Product Manager",
    image: "/img/testimonials/michael-lee.png",
  },
  {
    quote:
      "“Professional from start to finish. The Figma files were well organized and the design was ready for development.”",
    name: "James Wilson",
    role: "Business Owner",
    image: "/img/testimonials/james-wilson.png",
  },
  {
    quote:
      "“Sojib brought a fresh perspective to our project and created a user experience that feels both modern and easy to use. Highly recommended.”",
    name: "Ryan Smith",
    role: "Startup Founder",
    image: "/img/testimonials/ryan-smith.png",
  },
  {
    quote:
      "“Very professional and easy to work with. He paid attention to every detail and delivered a design that matched our vision perfectly.”",
    name: "Sophia Williams",
    role: "Business Owner",
    image: "/img/testimonials/sophia-williams.png",
  },
];
