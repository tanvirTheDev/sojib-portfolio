import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        {/* Remaining sections land here in the next phases. */}
        <div className="h-[120vh]" />
      </main>
    </>
  );
}
