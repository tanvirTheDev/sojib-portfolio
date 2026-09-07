import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Bento } from "@/components/site/Bento";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Bento />
        {/* Remaining sections land here in the next phases. */}
        <div className="h-[60vh]" />
      </main>
    </>
  );
}
