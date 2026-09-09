import type { Metadata } from "next";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import {
  AboutIntro,
  Philosophy,
  Experience,
  Gallery,
} from "@/components/site/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Md Sojib Miha is a UI/UX designer with 4+ years of experience across websites, SaaS products, mobile apps and eCommerce platforms.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      {/* Section order follows the Figma "About Me" frame. */}
      <main id="main">
        <AboutIntro />
        <Philosophy />
        <Experience />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
