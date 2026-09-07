import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Projects } from "@/components/site/Projects";
import { Bento } from "@/components/site/Bento";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Faq } from "@/components/site/Faq";
import { Pricing } from "@/components/site/Pricing";
import { Testimonials } from "@/components/site/Testimonials";

export default function HomePage() {
  return (
    <>
      <Navbar />
      {/* Section order follows the Figma frame order on the Home page. */}
      <main id="main">
        <Hero />
        <Projects />
        <Bento />
        <Services />
        <Process />
        <Faq />
        <Pricing />
        <Testimonials />
        {/* Remaining sections land here in the next phases. */}
        <div className="h-[60vh]" />
      </main>
    </>
  );
}
