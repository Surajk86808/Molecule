import dynamic from "next/dynamic";
import Navigation from "@/components/Navigation";
import About from "@/components/About";
import SignatureExperience from "@/components/SignatureExperience";
import Locations from "@/components/Locations";
import Gallery from "@/components/Gallery";
import Press from "@/components/Press";
import Footer from "@/components/Footer";

// Disable SSR for Three.js and heavy canvas components
const CanvasSequence = dynamic(() => import("@/components/CanvasSequence"), { ssr: false });
const Founders = dynamic(() => import("@/components/Founders"), { ssr: false });
export default function Home() {
  return (
    <main className="relative bg-dark min-h-screen text-white overflow-hidden">
      <Navigation />

      {/* SECTION 1 - Canvas Sequence */}
      <section id="hero" className="relative w-full">
        <CanvasSequence />
      </section>

      {/* SECTION 2 - About */}
      <About />

      {/* SECTION 3 - Signature Experience */}
      <SignatureExperience />

      {/* SECTION 4 - Locations */}
      <Locations />

      {/* SECTION 5 - Gallery */}
      <Gallery />

      {/* SECTION 6 - Founders */}
      <Founders />

      {/* SECTION 7 - Press & Awards */}
      <Press />

      {/* SECTION 8 - Contact & Footer */}
      <Footer />
    </main>
  );
}
