"use client";

import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";
import { useScroll } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen">
      <Navbar />

      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={181}
            imageFolderPath="/images/zonda-sequence"
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Footer / Additional Content if needed */}
      <footer className="relative z-20 py-12 text-center text-white/30 text-sm font-rajdhani uppercase tracking-widest bg-pagani-black">
        &copy; {new Date().getFullYear()} Lamborghini. All rights reserved.
      </footer>
    </main>
  );
}
